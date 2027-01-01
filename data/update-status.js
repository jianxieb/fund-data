var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:28:41+00:00",
      "asOf": "2026-12-30",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 79.13
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:28:41+00:00",
        "asOf": "2026-12-30",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 79.13
        }
      }
    },
    "indices": {
      "status": "failed",
      "attemptedAt": "2027-01-01T01:27:49+00:00",
      "exitCode": 1,
      "seconds": 27.5,
      "message": "000001 上证指数: available 2026-12-31\n000016 上证50: available 2026-12-31\n000300 沪深300: available 2026-12-31\n000905 中证500: available 2026-12-31\n000852 中证1000: available 2026-12-31\n932000 中证2000: available 2026-12-31\n399001 深证成指: cached 2026-12-30\n399006 创业板指: cached 2026-12-30\n000688 科创50: available 2026-12-31\n000698 科创100: available 2026-12-31\n899050 北证50: available 2026-12-31\n931643 科创创业50: available 2026-12-31\n8841431.WI 万得微盘股指数: unavailable 无日线\n{\"399001\": \"<urlopen error [Errno -5] No address associated with hostname>\", \"399006\": \"<urlopen error [Errno -5] No address associated with hostname>\"}\n\n本阶段未成功，已恢复页面数据：indices.js, index-history.json。\n",
      "error": "{\"399001\": \"<urlopen error [Errno -5] No address associated with hostname>\", \"399006\": \"<urlopen error [Errno -5] No address associated with hostname>\"}",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2027-01-01T01:27:49+00:00",
        "exitCode": 1,
        "seconds": 27.5,
        "message": "000001 上证指数: available 2026-12-31\n000016 上证50: available 2026-12-31\n000300 沪深300: available 2026-12-31\n000905 中证500: available 2026-12-31\n000852 中证1000: available 2026-12-31\n932000 中证2000: available 2026-12-31\n399001 深证成指: cached 2026-12-30\n399006 创业板指: cached 2026-12-30\n000688 科创50: available 2026-12-31\n000698 科创100: available 2026-12-31\n899050 北证50: available 2026-12-31\n931643 科创创业50: available 2026-12-31\n8841431.WI 万得微盘股指数: unavailable 无日线\n{\"399001\": \"<urlopen error [Errno -5] No address associated with hostname>\", \"399006\": \"<urlopen error [Errno -5] No address associated with hostname>\"}\n\n本阶段未成功，已恢复页面数据：indices.js, index-history.json。\n",
        "error": "{\"399001\": \"<urlopen error [Errno -5] No address associated with hostname>\", \"399006\": \"<urlopen error [Errno -5] No address associated with hostname>\"}",
        "mode": "online"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2027-01-01T01:31:23+00:00",
      "exitCode": 0,
      "seconds": 2.5,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2027-01-01T01:31:23+00:00",
        "exitCode": 0,
        "seconds": 2.5,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2027-01-01T01:31:34+00:00",
      "exitCode": 0,
      "seconds": 0.9,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2027-01-01T01:31:34+00:00",
        "exitCode": 0,
        "seconds": 0.9,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:23+00:00",
      "records": 395,
      "asOf": "2026-12-30",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.49
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:23+00:00",
        "records": 395,
        "asOf": "2026-12-30",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 2.49
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2027-01-01T01:31:18+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "us:SPY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
        },
        "us:VOO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
        },
        "us:IVV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
        },
        "us:SSO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
        },
        "us:UPRO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
        },
        "us:QQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
        },
        "us:QQQM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
        },
        "us:QLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
        },
        "us:TQQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
        },
        "us:VTI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
        },
        "us:VXUS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
        },
        "us:SCHG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
        },
        "us:QUAL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
        },
        "us:SCHD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
        },
        "us:VGT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
        },
        "us:XLK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
        },
        "us:SOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
        },
        "us:SMH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
        },
        "us:USD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
        },
        "us:SOXL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
        },
        "us:QQQI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
        },
        "us:SPYI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
        },
        "us:QYLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
        },
        "us:JEPI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
        },
        "us:JEPQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
        },
        "us:SPMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
        },
        "us:MTUM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
        },
        "us:XMMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
        },
        "us:FDMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
        },
        "us:BOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
        },
        "us:SGOV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
        },
        "us:SHY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
        },
        "us:IEI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
        },
        "us:IEF": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
        },
        "us:TLH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
        },
        "us:TLT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
        },
        "us:GOVT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
        },
        "us:TIP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
        },
        "stock:AAPL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
        },
        "stock:MSFT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
        },
        "stock:GOOGL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
        },
        "stock:AMZN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
        },
        "stock:META": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
        },
        "stock:AVGO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
        },
        "stock:NFLX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
        },
        "stock:ORCL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
        },
        "stock:CRM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
        },
        "stock:ADBE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
        },
        "stock:INTU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
        },
        "stock:ADP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
        },
        "stock:V": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
        },
        "stock:MA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
        },
        "stock:SPGI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
        },
        "stock:COST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
        },
        "stock:WMT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
        },
        "stock:PG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
        },
        "stock:KO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
        },
        "stock:PEP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
        },
        "stock:MCD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
        },
        "stock:HD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
        },
        "stock:JPM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
        },
        "stock:BRK-B": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
        },
        "stock:LLY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
        },
        "stock:JNJ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
        },
        "stock:ABBV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
        },
        "stock:UNH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
        },
        "stock:ISRG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
        },
        "stock:ABT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
        },
        "stock:XOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
        },
        "stock:CVX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
        },
        "stock:NEE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
        },
        "stock:DUK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
        },
        "stock:PM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
        },
        "stock:O": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
        },
        "stock:VZ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
        },
        "stock:CAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
        },
        "stock:DE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
        },
        "stock:GE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
        },
        "stock:ETN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
        },
        "stock:GEV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
        },
        "stock:AMD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
        },
        "stock:ANET": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
        },
        "stock:PLTR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
        },
        "stock:CRWD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
        },
        "stock:APP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
        },
        "stock:HOOD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
        },
        "stock:ALAB": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
        },
        "stock:TXN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
        },
        "stock:QCOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
        },
        "stock:AMAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
        },
        "stock:LRCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
        },
        "stock:NVDA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
        },
        "stock:TSM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
        },
        "stock:MU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
        },
        "stock:LITE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
        },
        "stock:TSLA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
        },
        "stock:SPCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
        },
        "stock:COHR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
        },
        "stock:RDDT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
        },
        "stock:VRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
        },
        "stock:CDNS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
        },
        "stock:KLAC": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
        },
        "stock:FTNT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
        },
        "stock:NOW": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
        },
        "stock:MCO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
        },
        "stock:MSCI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
        },
        "stock:CTAS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
        },
        "stock:ROP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
        },
        "stock:PH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
        },
        "stock:FAST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
        },
        "stock:CPRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
        },
        "stock:ADSK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
        },
        "stock:JBL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
        },
        "stock:LIN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
        },
        "stock:WM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
        },
        "stock:APH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
        },
        "stock:ODFL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-31",
          "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
        },
        "fund:004685": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004685.html"
        },
        "fund:001437": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001437.html"
        },
        "fund:519196": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519196.html"
        },
        "fund:001323": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001323.html"
        },
        "fund:002910": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002910.html"
        },
        "fund:001856": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001856.html"
        },
        "fund:005094": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005094.html"
        },
        "fund:003598": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003598.html"
        },
        "fund:000940": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
        },
        "fund:001513": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001513.html"
        },
        "fund:519195": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519195.html"
        },
        "fund:005851": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005851.html"
        },
        "fund:002450": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002450.html"
        },
        "fund:006533": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006533.html"
        },
        "fund:001018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001018.html"
        },
        "fund:001076": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001076.html"
        },
        "fund:001564": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001564.html"
        },
        "fund:001194": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001194.html"
        },
        "fund:000390": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000390.html"
        },
        "fund:161912": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161912.html"
        },
        "fund:000480": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000480.html"
        },
        "fund:001678": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001678.html"
        },
        "fund:000628": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000628.html"
        },
        "fund:001322": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001322.html"
        },
        "fund:007346": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007346.html"
        },
        "fund:000979": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000979.html"
        },
        "fund:001917": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001917.html"
        },
        "fund:100039": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100039.html"
        },
        "fund:000411": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000411.html"
        },
        "fund:720001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720001.html"
        },
        "fund:166301": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166301.html"
        },
        "fund:006751": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006751.html"
        },
        "fund:660015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660015.html"
        },
        "fund:002152": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002152.html"
        },
        "fund:001672": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001672.html"
        },
        "fund:007343": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
        },
        "fund:006976": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006976.html"
        },
        "fund:003304": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003304.html"
        },
        "fund:519133": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519133.html"
        },
        "fund:004206": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
        },
        "fund:110001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110001.html"
        },
        "fund:001480": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001480.html"
        },
        "fund:005161": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005161.html"
        },
        "fund:002289": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002289.html"
        },
        "fund:163415": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
        },
        "fund:519212": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519212.html"
        },
        "fund:001208": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001208.html"
        },
        "fund:501079": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501079.html"
        },
        "fund:519702": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519702.html"
        },
        "fund:110013": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110013.html"
        },
        "fund:006195": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006195.html"
        },
        "fund:006502": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006502.html"
        },
        "fund:005660": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
        },
        "fund:006551": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006551.html"
        },
        "fund:007355": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007355.html"
        },
        "fund:001832": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001832.html"
        },
        "fund:002980": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002980.html"
        },
        "fund:005903": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005903.html"
        },
        "fund:166002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166002.html"
        },
        "fund:001048": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001048.html"
        },
        "fund:005310": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005310.html"
        },
        "fund:002833": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002833.html"
        },
        "fund:090018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090018.html"
        },
        "fund:006025": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006025.html"
        },
        "fund:005729": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005729.html"
        },
        "fund:000534": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
        },
        "fund:000242": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
        },
        "fund:002252": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002252.html"
        },
        "fund:004320": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004320.html"
        },
        "fund:470009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470009.html"
        },
        "fund:519003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519003.html"
        },
        "fund:260112": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260112.html"
        },
        "fund:003175": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003175.html"
        },
        "fund:630002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630002.html"
        },
        "fund:501046": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501046.html"
        },
        "fund:002258": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002258.html"
        },
        "fund:001743": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001743.html"
        },
        "fund:004784": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004784.html"
        },
        "fund:002770": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002770.html"
        },
        "fund:002292": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002292.html"
        },
        "fund:180031": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180031.html"
        },
        "fund:000404": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000404.html"
        },
        "fund:040025": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040025.html"
        },
        "fund:090019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090019.html"
        },
        "fund:167002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_167002.html"
        },
        "fund:110009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110009.html"
        },
        "fund:671030": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_671030.html"
        },
        "fund:005914": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005914.html"
        },
        "fund:005819": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
        },
        "fund:006904": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006904.html"
        },
        "fund:007497": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007497.html"
        },
        "fund:003822": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003822.html"
        },
        "fund:000742": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000742.html"
        },
        "fund:001144": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001144.html"
        },
        "fund:000969": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000969.html"
        },
        "fund:006567": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006567.html"
        },
        "fund:001170": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
        },
        "fund:000006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000006.html"
        },
        "fund:006100": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006100.html"
        },
        "fund:000513": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000513.html"
        },
        "fund:004475": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004475.html"
        },
        "fund:000598": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
        },
        "fund:000308": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000308.html"
        },
        "fund:519191": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519191.html"
        },
        "fund:001532": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001532.html"
        },
        "fund:377240": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377240.html"
        },
        "fund:007449": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007449.html"
        },
        "fund:001959": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001959.html"
        },
        "fund:005844": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005844.html"
        },
        "fund:160613": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160613.html"
        },
        "fund:519674": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519674.html"
        },
        "fund:007490": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007490.html"
        },
        "fund:090007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090007.html"
        },
        "fund:519778": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519778.html"
        },
        "fund:001072": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
        },
        "fund:002095": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002095.html"
        },
        "fund:005598": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005598.html"
        },
        "fund:003853": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003853.html"
        },
        "fund:260111": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260111.html"
        },
        "fund:202213": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202213.html"
        },
        "fund:001892": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001892.html"
        },
        "fund:000418": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
        },
        "fund:006265": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006265.html"
        },
        "fund:003857": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003857.html"
        },
        "fund:005119": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005119.html"
        },
        "fund:110005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110005.html"
        },
        "fund:700003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700003.html"
        },
        "fund:519644": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519644.html"
        },
        "fund:161132": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161132.html"
        },
        "fund:501015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501015.html"
        },
        "fund:519181": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519181.html"
        },
        "fund:002160": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002160.html"
        },
        "fund:001287": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001287.html"
        },
        "fund:004814": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004814.html"
        },
        "fund:004616": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004616.html"
        },
        "fund:121010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121010.html"
        },
        "fund:007685": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007685.html"
        },
        "fund:168401": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_168401.html"
        },
        "fund:005299": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005299.html"
        },
        "fund:003624": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003624.html"
        },
        "fund:570008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_570008.html"
        },
        "fund:000574": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000574.html"
        },
        "fund:162201": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162201.html"
        },
        "fund:110029": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110029.html"
        },
        "fund:519185": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
        },
        "fund:020018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020018.html"
        },
        "fund:001718": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001718.html"
        },
        "fund:257070": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257070.html"
        },
        "fund:001725": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001725.html"
        },
        "fund:003293": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
        },
        "fund:000688": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000688.html"
        },
        "fund:020009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
        },
        "fund:004448": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004448.html"
        },
        "fund:002446": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002446.html"
        },
        "fund:050010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050010.html"
        },
        "fund:110012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110012.html"
        },
        "fund:004958": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
        },
        "fund:006624": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006624.html"
        },
        "fund:000259": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000259.html"
        },
        "fund:001071": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001071.html"
        },
        "fund:169103": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169103.html"
        },
        "fund:001216": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001216.html"
        },
        "fund:001753": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001753.html"
        },
        "fund:001410": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001410.html"
        },
        "fund:270028": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270028.html"
        },
        "fund:002229": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002229.html"
        },
        "fund:481001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481001.html"
        },
        "fund:519773": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519773.html"
        },
        "fund:006522": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006522.html"
        },
        "fund:004423": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004423.html"
        },
        "fund:519704": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519704.html"
        },
        "fund:240022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240022.html"
        },
        "fund:310358": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310358.html"
        },
        "fund:004390": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
        },
        "fund:460007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460007.html"
        },
        "fund:005550": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005550.html"
        },
        "fund:002692": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002692.html"
        },
        "fund:000020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000020.html"
        },
        "fund:005962": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005962.html"
        },
        "fund:006081": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006081.html"
        },
        "fund:002281": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002281.html"
        },
        "fund:166001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166001.html"
        },
        "fund:001117": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001117.html"
        },
        "fund:000165": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000165.html"
        },
        "fund:000663": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000663.html"
        },
        "fund:166020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166020.html"
        },
        "fund:001528": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001528.html"
        },
        "fund:003961": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003961.html"
        },
        "fund:002563": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002563.html"
        },
        "fund:202023": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202023.html"
        },
        "fund:320003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320003.html"
        },
        "fund:001536": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001536.html"
        },
        "fund:519688": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519688.html"
        },
        "fund:000828": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000828.html"
        },
        "fund:257020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257020.html"
        },
        "fund:007639": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007639.html"
        },
        "fund:001603": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001603.html"
        },
        "fund:003396": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003396.html"
        },
        "fund:165516": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165516.html"
        },
        "fund:519091": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519091.html"
        },
        "fund:001956": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001956.html"
        },
        "fund:001538": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001538.html"
        },
        "fund:001975": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001975.html"
        },
        "fund:001606": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001606.html"
        },
        "fund:006281": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006281.html"
        },
        "fund:001985": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001985.html"
        },
        "fund:001370": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001370.html"
        },
        "fund:481015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
        },
        "fund:001184": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001184.html"
        },
        "fund:006887": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006887.html"
        },
        "fund:161222": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161222.html"
        },
        "fund:121006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121006.html"
        },
        "fund:000756": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
        },
        "fund:000354": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000354.html"
        },
        "fund:487016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487016.html"
        },
        "fund:090013": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090013.html"
        },
        "fund:000577": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000577.html"
        },
        "fund:519712": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
        },
        "fund:001677": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001677.html"
        },
        "fund:673141": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
        },
        "fund:161225": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161225.html"
        },
        "fund:162204": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162204.html"
        },
        "fund:007146": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007146.html"
        },
        "fund:160916": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160916.html"
        },
        "fund:070027": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070027.html"
        },
        "fund:164205": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164205.html"
        },
        "fund:000717": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
        },
        "fund:001103": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
        },
        "fund:163822": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163822.html"
        },
        "fund:002244": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002244.html"
        },
        "fund:519700": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519700.html"
        },
        "fund:288001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288001.html"
        },
        "fund:519697": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519697.html"
        },
        "fund:000652": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000652.html"
        },
        "fund:000739": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
        },
        "fund:161706": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161706.html"
        },
        "fund:005576": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005576.html"
        },
        "fund:004604": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004604.html"
        },
        "fund:001198": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001198.html"
        },
        "fund:007777": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007777.html"
        },
        "fund:000327": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000327.html"
        },
        "fund:202027": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202027.html"
        },
        "fund:210002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210002.html"
        },
        "fund:004890": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004890.html"
        },
        "fund:580001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580001.html"
        },
        "fund:001167": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001167.html"
        },
        "fund:001667": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001667.html"
        },
        "fund:005821": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005821.html"
        },
        "fund:004818": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
        },
        "fund:163804": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
        },
        "fund:260101": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260101.html"
        },
        "fund:260117": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260117.html"
        },
        "fund:006314": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006314.html"
        },
        "fund:002125": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002125.html"
        },
        "fund:000805": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
        },
        "fund:001664": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001664.html"
        },
        "fund:000462": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000462.html"
        },
        "fund:002407": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002407.html"
        },
        "fund:001070": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001070.html"
        },
        "fund:002256": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002256.html"
        },
        "fund:110023": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110023.html"
        },
        "fund:000586": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000586.html"
        },
        "fund:501075": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
        },
        "fund:501073": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501073.html"
        },
        "fund:001736": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001736.html"
        },
        "fund:002291": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002291.html"
        },
        "fund:240011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
        },
        "fund:110015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110015.html"
        },
        "fund:004138": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
        },
        "fund:375010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_375010.html"
        },
        "fund:000011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000011.html"
        },
        "fund:160603": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160603.html"
        },
        "fund:519089": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519089.html"
        },
        "fund:519766": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519766.html"
        },
        "fund:007353": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007353.html"
        },
        "fund:002597": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002597.html"
        },
        "fund:006879": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006879.html"
        },
        "fund:004450": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004450.html"
        },
        "fund:001898": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001898.html"
        },
        "fund:001302": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001302.html"
        },
        "fund:540010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540010.html"
        },
        "fund:001008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
        },
        "fund:501070": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501070.html"
        },
        "fund:166005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166005.html"
        },
        "fund:002542": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002542.html"
        },
        "fund:005875": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005875.html"
        },
        "fund:161810": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161810.html"
        },
        "fund:001801": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001801.html"
        },
        "fund:001694": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001694.html"
        },
        "fund:000263": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000263.html"
        },
        "fund:519909": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
        },
        "fund:200015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200015.html"
        },
        "fund:001990": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001990.html"
        },
        "fund:001244": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
        },
        "fund:002560": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002560.html"
        },
        "fund:630008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630008.html"
        },
        "fund:000697": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000697.html"
        },
        "fund:001808": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001808.html"
        },
        "fund:370027": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370027.html"
        },
        "fund:952004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_952004.html"
        },
        "fund:004357": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004357.html"
        },
        "fund:004674": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004674.html"
        },
        "fund:519698": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519698.html"
        },
        "fund:002179": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002179.html"
        },
        "fund:163406": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163406.html"
        },
        "fund:006154": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006154.html"
        },
        "fund:002420": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
        },
        "fund:580009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
        },
        "fund:004707": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004707.html"
        },
        "fund:002064": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002064.html"
        },
        "fund:001404": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001404.html"
        },
        "fund:004393": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004393.html"
        },
        "fund:006868": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006868.html"
        },
        "fund:002350": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002350.html"
        },
        "fund:002482": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002482.html"
        },
        "fund:004640": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004640.html"
        },
        "fund:001044": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001044.html"
        },
        "fund:160324": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160324.html"
        },
        "fund:000039": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000039.html"
        },
        "fund:090004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090004.html"
        },
        "fund:001036": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001036.html"
        },
        "fund:000803": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000803.html"
        },
        "fund:673060": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673060.html"
        },
        "fund:003501": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003501.html"
        },
        "fund:050009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050009.html"
        },
        "fund:161219": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161219.html"
        },
        "fund:001581": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001581.html"
        },
        "fund:005794": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005794.html"
        },
        "fund:005457": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005457.html"
        },
        "fund:005760": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005760.html"
        },
        "fund:005967": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005967.html"
        },
        "fund:519727": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519727.html"
        },
        "fund:110002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110002.html"
        },
        "fund:005472": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005472.html"
        },
        "fund:165531": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165531.html"
        },
        "fund:001181": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001181.html"
        },
        "fund:005876": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005876.html"
        },
        "fund:005741": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005741.html"
        },
        "fund:006392": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006392.html"
        },
        "fund:000520": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000520.html"
        },
        "fund:001182": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001182.html"
        },
        "fund:550009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550009.html"
        },
        "fund:005001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005001.html"
        },
        "fund:005251": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005251.html"
        },
        "fund:519995": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519995.html"
        },
        "fund:004666": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004666.html"
        },
        "fund:005668": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
        },
        "fund:005669": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005669.html"
        },
        "fund:320005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320005.html"
        },
        "fund:001577": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001577.html"
        },
        "fund:001702": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001702.html"
        },
        "fund:000823": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000823.html"
        },
        "fund:001186": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
        },
        "fund:001188": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
        },
        "fund:080002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080002.html"
        },
        "fund:005128": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005128.html"
        },
        "fund:001373": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001373.html"
        },
        "fund:240002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240002.html"
        },
        "fund:007340": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007340.html"
        },
        "fund:160133": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160133.html"
        },
        "fund:450001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
        },
        "fund:000601": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
        },
        "fund:000082": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000082.html"
        },
        "fund:002772": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002772.html"
        },
        "fund:001650": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001650.html"
        },
        "fund:001811": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001811.html"
        },
        "fund:000991": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000991.html"
        },
        "fund:005810": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005810.html"
        },
        "fund:007460": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007460.html"
        },
        "fund:000436": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000436.html"
        },
        "fund:001039": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001039.html"
        },
        "fund:001508": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001508.html"
        },
        "fund:501078": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501078.html"
        },
        "fund:169104": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
        },
        "fund:217021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217021.html"
        },
        "fund:519997": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519997.html"
        },
        "fund:160919": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160919.html"
        },
        "fund:004374": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004374.html"
        },
        "fund:006274": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006274.html"
        },
        "fund:007126": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007126.html"
        },
        "fund:162102": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162102.html"
        },
        "fund:001476": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001476.html"
        },
        "fund:006648": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006648.html"
        },
        "fund:005267": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005267.html"
        },
        "fund:003165": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003165.html"
        },
        "fund:000609": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000609.html"
        },
        "fund:163807": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163807.html"
        },
        "fund:161903": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161903.html"
        },
        "fund:001105": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
        },
        "fund:202001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202001.html"
        },
        "fund:000573": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000573.html"
        },
        "fund:360016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
        },
        "fund:005136": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005136.html"
        },
        "fund:001511": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001511.html"
        },
        "fund:001396": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001396.html"
        },
        "fund:002768": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002768.html"
        },
        "fund:000603": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000603.html"
        },
        "fund:003025": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003025.html"
        },
        "fund:481010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481010.html"
        },
        "fund:002121": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002121.html"
        },
        "fund:450009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450009.html"
        },
        "fund:320015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
        },
        "fund:006257": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006257.html"
        },
        "fund:320011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320011.html"
        },
        "fund:000457": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000457.html"
        },
        "fund:161611": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161611.html"
        },
        "fund:002049": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002049.html"
        },
        "fund:002545": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002545.html"
        },
        "fund:004745": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004745.html"
        },
        "fund:519005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519005.html"
        },
        "fund:000408": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
        },
        "fund:200012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
        },
        "fund:590003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590003.html"
        },
        "fund:004148": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004148.html"
        },
        "fund:007349": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007349.html"
        },
        "fund:004075": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004075.html"
        },
        "fund:450002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450002.html"
        },
        "fund:202002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
        },
        "fund:000527": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000527.html"
        },
        "fund:501077": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
        },
        "fund:206009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206009.html"
        },
        "fund:006348": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006348.html"
        },
        "fund:000547": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000547.html"
        },
        "fund:004641": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004641.html"
        },
        "fund:217013": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217013.html"
        },
        "fund:673110": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673110.html"
        },
        "fund:519935": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519935.html"
        },
        "fund:260115": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260115.html"
        },
        "fund:080005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080005.html"
        },
        "fund:006430": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006430.html"
        },
        "fund:005268": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005268.html"
        },
        "fund:320001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320001.html"
        },
        "fund:006921": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006921.html"
        },
        "fund:001473": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001473.html"
        },
        "fund:006122": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006122.html"
        },
        "fund:000925": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000925.html"
        },
        "fund:001227": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001227.html"
        },
        "fund:001060": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
        },
        "fund:002537": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002537.html"
        },
        "fund:000965": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000965.html"
        },
        "fund:519198": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
        },
        "fund:070002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070002.html"
        },
        "fund:519736": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519736.html"
        },
        "fund:005399": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005399.html"
        },
        "fund:519756": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519756.html"
        },
        "fund:005176": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
        },
        "fund:005616": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005616.html"
        },
        "fund:257010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257010.html"
        },
        "fund:501022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501022.html"
        },
        "fund:005682": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005682.html"
        },
        "fund:080001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080001.html"
        },
        "fund:000939": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000939.html"
        },
        "fund:163411": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163411.html"
        },
        "fund:460009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460009.html"
        },
        "fund:519029": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519029.html"
        },
        "fund:160106": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160106.html"
        },
        "fund:006013": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
        },
        "fund:750001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750001.html"
        },
        "fund:000219": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000219.html"
        },
        "fund:001411": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001411.html"
        },
        "fund:100016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100016.html"
        },
        "fund:257030": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257030.html"
        },
        "fund:002181": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002181.html"
        },
        "fund:005955": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005955.html"
        },
        "fund:005777": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005777.html"
        },
        "fund:002801": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002801.html"
        },
        "fund:550002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550002.html"
        },
        "fund:290011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_290011.html"
        },
        "fund:240004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240004.html"
        },
        "fund:000778": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000778.html"
        },
        "fund:161005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161005.html"
        },
        "fund:255010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_255010.html"
        },
        "fund:020023": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020023.html"
        },
        "fund:160605": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160605.html"
        },
        "fund:470098": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470098.html"
        },
        "fund:150968": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_150968.html"
        },
        "fund:001974": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001974.html"
        },
        "fund:001487": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001487.html"
        },
        "fund:000592": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000592.html"
        },
        "fund:000136": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000136.html"
        },
        "fund:160610": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160610.html"
        },
        "fund:570001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_570001.html"
        },
        "fund:005090": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
        },
        "fund:001272": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001272.html"
        },
        "fund:000173": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
        },
        "fund:481017": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
        },
        "fund:450010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450010.html"
        },
        "fund:483003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_483003.html"
        },
        "fund:112002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_112002.html"
        },
        "fund:206012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206012.html"
        },
        "fund:005635": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005635.html"
        },
        "fund:005743": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005743.html"
        },
        "fund:007549": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007549.html"
        },
        "fund:005840": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
        },
        "fund:002846": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002846.html"
        },
        "fund:519033": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519033.html"
        },
        "fund:001345": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001345.html"
        },
        "fund:040035": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040035.html"
        },
        "fund:161606": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161606.html"
        },
        "fund:240017": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
        },
        "fund:001535": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001535.html"
        },
        "fund:006603": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006603.html"
        },
        "fund:110025": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110025.html"
        },
        "fund:003882": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003882.html"
        },
        "fund:001810": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001810.html"
        },
        "fund:519908": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519908.html"
        },
        "fund:001433": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001433.html"
        },
        "fund:003839": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003839.html"
        },
        "fund:002340": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002340.html"
        },
        "fund:160813": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160813.html"
        },
        "fund:001741": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001741.html"
        },
        "fund:001613": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001613.html"
        },
        "fund:550015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550015.html"
        },
        "fund:100060": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100060.html"
        },
        "fund:519672": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519672.html"
        },
        "fund:673010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673010.html"
        },
        "fund:001279": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
        },
        "fund:004355": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004355.html"
        },
        "fund:001053": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001053.html"
        },
        "fund:005826": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005826.html"
        },
        "fund:005421": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005421.html"
        },
        "fund:004986": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004986.html"
        },
        "fund:001878": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001878.html"
        },
        "fund:005225": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005225.html"
        },
        "fund:163402": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163402.html"
        },
        "fund:001714": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001714.html"
        },
        "fund:163412": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163412.html"
        },
        "fund:001541": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001541.html"
        },
        "fund:519035": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519035.html"
        },
        "fund:000541": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000541.html"
        },
        "fund:005730": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005730.html"
        },
        "fund:000967": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000967.html"
        },
        "fund:002001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002001.html"
        },
        "fund:000916": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000916.html"
        },
        "fund:001562": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001562.html"
        },
        "fund:160607": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160607.html"
        },
        "fund:001125": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001125.html"
        },
        "fund:001955": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001955.html"
        },
        "fund:540007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
        },
        "fund:070019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070019.html"
        },
        "fund:160518": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160518.html"
        },
        "fund:000751": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000751.html"
        },
        "fund:519008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519008.html"
        },
        "fund:001692": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001692.html"
        },
        "fund:202212": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202212.html"
        },
        "fund:165313": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165313.html"
        },
        "fund:160105": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160105.html"
        },
        "fund:151001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_151001.html"
        },
        "fund:450004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450004.html"
        },
        "fund:002124": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002124.html"
        },
        "fund:001158": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001158.html"
        },
        "fund:000928": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000928.html"
        },
        "fund:519019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519019.html"
        },
        "fund:580008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580008.html"
        },
        "fund:002251": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002251.html"
        },
        "fund:000877": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000877.html"
        },
        "fund:006132": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006132.html"
        },
        "fund:001342": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001342.html"
        },
        "fund:162006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162006.html"
        },
        "fund:377010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
        },
        "fund:519020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519020.html"
        },
        "fund:002288": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002288.html"
        },
        "fund:001382": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001382.html"
        },
        "fund:002669": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002669.html"
        },
        "fund:002851": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002851.html"
        },
        "fund:210004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210004.html"
        },
        "fund:006002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006002.html"
        },
        "fund:001765": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001765.html"
        },
        "fund:519979": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519979.html"
        },
        "fund:540006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540006.html"
        },
        "fund:166009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166009.html"
        },
        "fund:002137": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002137.html"
        },
        "fund:270002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270002.html"
        },
        "fund:001651": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001651.html"
        },
        "fund:001723": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001723.html"
        },
        "fund:002021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002021.html"
        },
        "fund:005732": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005732.html"
        },
        "fund:005939": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005939.html"
        },
        "fund:040008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040008.html"
        },
        "fund:519017": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519017.html"
        },
        "fund:240005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240005.html"
        },
        "fund:169105": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169105.html"
        },
        "fund:001224": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001224.html"
        },
        "fund:519013": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519013.html"
        },
        "fund:005109": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005109.html"
        },
        "fund:001475": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001475.html"
        },
        "fund:000714": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000714.html"
        },
        "fund:001256": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001256.html"
        },
        "fund:001534": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001534.html"
        },
        "fund:005904": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005904.html"
        },
        "fund:217020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217020.html"
        },
        "fund:070003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070003.html"
        },
        "fund:530006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530006.html"
        },
        "fund:001366": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001366.html"
        },
        "fund:006429": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006429.html"
        },
        "fund:001656": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001656.html"
        },
        "fund:090016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090016.html"
        },
        "fund:002210": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002210.html"
        },
        "fund:000689": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000689.html"
        },
        "fund:070032": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070032.html"
        },
        "fund:162214": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162214.html"
        },
        "fund:007119": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007119.html"
        },
        "fund:180012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
        },
        "fund:519120": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519120.html"
        },
        "fund:000021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
        },
        "fund:180001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180001.html"
        },
        "fund:040015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040015.html"
        },
        "fund:001749": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001749.html"
        },
        "fund:001496": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001496.html"
        },
        "fund:003593": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003593.html"
        },
        "fund:000362": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000362.html"
        },
        "fund:519069": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519069.html"
        },
        "fund:003291": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003291.html"
        },
        "fund:000595": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000595.html"
        },
        "fund:002808": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002808.html"
        },
        "fund:001028": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001028.html"
        },
        "fund:519918": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519918.html"
        },
        "fund:400003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400003.html"
        },
        "fund:001740": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001740.html"
        },
        "fund:005630": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
        },
        "fund:050004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050004.html"
        },
        "fund:001717": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001717.html"
        },
        "fund:001156": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
        },
        "fund:160627": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160627.html"
        },
        "fund:000634": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000634.html"
        },
        "fund:006527": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006527.html"
        },
        "fund:040001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040001.html"
        },
        "fund:000977": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000977.html"
        },
        "fund:005009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005009.html"
        },
        "fund:001173": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001173.html"
        },
        "fund:000531": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000531.html"
        },
        "fund:260103": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260103.html"
        },
        "fund:360011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
        },
        "fund:180010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180010.html"
        },
        "fund:121002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121002.html"
        },
        "fund:002358": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002358.html"
        },
        "fund:004476": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004476.html"
        },
        "fund:003516": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003516.html"
        },
        "fund:001576": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001576.html"
        },
        "fund:202011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
        },
        "fund:000409": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000409.html"
        },
        "fund:000270": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000270.html"
        },
        "fund:519066": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519066.html"
        },
        "fund:487021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
        },
        "fund:166019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166019.html"
        },
        "fund:001712": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001712.html"
        },
        "fund:040011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040011.html"
        },
        "fund:007470": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007470.html"
        },
        "fund:519011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519011.html"
        },
        "fund:690005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690005.html"
        },
        "fund:000061": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
        },
        "fund:160127": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160127.html"
        },
        "fund:003378": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003378.html"
        },
        "fund:001915": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001915.html"
        },
        "fund:121003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121003.html"
        },
        "fund:420001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420001.html"
        },
        "fund:206001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206001.html"
        },
        "fund:050001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050001.html"
        },
        "fund:519097": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519097.html"
        },
        "fund:630011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630011.html"
        },
        "fund:006266": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006266.html"
        },
        "fund:005596": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005596.html"
        },
        "fund:240020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240020.html"
        },
        "fund:001704": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001704.html"
        },
        "fund:206002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206002.html"
        },
        "fund:000199": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000199.html"
        },
        "fund:001705": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001705.html"
        },
        "fund:410007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410007.html"
        },
        "fund:690001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
        },
        "fund:001637": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001637.html"
        },
        "fund:660003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660003.html"
        },
        "fund:004905": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
        },
        "fund:000993": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
        },
        "fund:373020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_373020.html"
        },
        "fund:519668": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519668.html"
        },
        "fund:005742": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005742.html"
        },
        "fund:090003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090003.html"
        },
        "fund:530003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
        },
        "fund:370024": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370024.html"
        },
        "fund:519929": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519929.html"
        },
        "fund:000824": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
        },
        "fund:006608": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006608.html"
        },
        "fund:530012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530012.html"
        },
        "fund:000727": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
        },
        "fund:006259": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006259.html"
        },
        "fund:002272": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002272.html"
        },
        "fund:090001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090001.html"
        },
        "fund:070018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070018.html"
        },
        "fund:090009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090009.html"
        },
        "fund:005805": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005805.html"
        },
        "fund:005634": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005634.html"
        },
        "fund:000431": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000431.html"
        },
        "fund:000584": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000584.html"
        },
        "fund:270021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270021.html"
        },
        "fund:001313": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001313.html"
        },
        "fund:169101": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
        },
        "fund:100020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100020.html"
        },
        "fund:000960": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000960.html"
        },
        "fund:001815": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001815.html"
        },
        "fund:020015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020015.html"
        },
        "fund:519015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519015.html"
        },
        "fund:002031": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002031.html"
        },
        "fund:660004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660004.html"
        },
        "fund:001163": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
        },
        "fund:320016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320016.html"
        },
        "fund:006299": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006299.html"
        },
        "fund:005041": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
        },
        "fund:121008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121008.html"
        },
        "fund:001112": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001112.html"
        },
        "fund:000029": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000029.html"
        },
        "fund:162208": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162208.html"
        },
        "fund:519975": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
        },
        "fund:000471": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000471.html"
        },
        "fund:005738": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005738.html"
        },
        "fund:217010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217010.html"
        },
        "fund:000612": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
        },
        "fund:690007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690007.html"
        },
        "fund:003032": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003032.html"
        },
        "fund:004394": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
        },
        "fund:519772": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519772.html"
        },
        "fund:004119": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
        },
        "fund:168601": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_168601.html"
        },
        "fund:005739": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005739.html"
        },
        "fund:501051": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501051.html"
        },
        "fund:360006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360006.html"
        },
        "fund:003834": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003834.html"
        },
        "fund:001605": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001605.html"
        },
        "fund:288002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
        },
        "fund:450003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450003.html"
        },
        "fund:001933": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001933.html"
        },
        "fund:006796": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006796.html"
        },
        "fund:005311": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005311.html"
        },
        "fund:217001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217001.html"
        },
        "fund:213008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213008.html"
        },
        "fund:001822": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001822.html"
        },
        "fund:163417": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163417.html"
        },
        "fund:005075": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005075.html"
        },
        "fund:000729": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000729.html"
        },
        "fund:001236": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001236.html"
        },
        "fund:000831": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000831.html"
        },
        "fund:001471": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001471.html"
        },
        "fund:020005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020005.html"
        },
        "fund:001980": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001980.html"
        },
        "fund:006250": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006250.html"
        },
        "fund:000083": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000083.html"
        },
        "fund:590006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590006.html"
        },
        "fund:002345": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002345.html"
        },
        "fund:000336": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000336.html"
        },
        "fund:040016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040016.html"
        },
        "fund:169102": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169102.html"
        },
        "fund:162607": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162607.html"
        },
        "fund:070010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070010.html"
        },
        "fund:006243": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006243.html"
        },
        "fund:001222": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001222.html"
        },
        "fund:501083": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501083.html"
        },
        "fund:000127": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000127.html"
        },
        "fund:240008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240008.html"
        },
        "fund:630016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
        },
        "fund:270006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270006.html"
        },
        "fund:160918": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160918.html"
        },
        "fund:001215": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
        },
        "fund:420003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420003.html"
        },
        "fund:000294": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000294.html"
        },
        "fund:000001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000001.html"
        },
        "fund:005244": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005244.html"
        },
        "fund:320007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320007.html"
        },
        "fund:163810": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163810.html"
        },
        "fund:007137": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007137.html"
        },
        "fund:270007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270007.html"
        },
        "fund:001126": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001126.html"
        },
        "fund:000532": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000532.html"
        },
        "fund:000279": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000279.html"
        },
        "fund:690011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690011.html"
        },
        "fund:320012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320012.html"
        },
        "fund:660005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
        },
        "fund:001445": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001445.html"
        },
        "fund:090015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090015.html"
        },
        "fund:001703": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001703.html"
        },
        "fund:501054": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501054.html"
        },
        "fund:007345": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007345.html"
        },
        "fund:378010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
        },
        "fund:410001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
        },
        "fund:005711": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005711.html"
        },
        "fund:005262": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005262.html"
        },
        "fund:000535": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000535.html"
        },
        "fund:001858": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001858.html"
        },
        "fund:006881": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006881.html"
        },
        "fund:004698": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004698.html"
        },
        "fund:233011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233011.html"
        },
        "fund:000866": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000866.html"
        },
        "fund:360012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360012.html"
        },
        "fund:400001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400001.html"
        },
        "fund:001558": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001558.html"
        },
        "fund:000594": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000594.html"
        },
        "fund:000124": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000124.html"
        },
        "fund:000963": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000963.html"
        },
        "fund:000524": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000524.html"
        },
        "fund:160505": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160505.html"
        },
        "fund:240001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240001.html"
        },
        "fund:006336": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006336.html"
        },
        "fund:001500": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001500.html"
        },
        "fund:660001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660001.html"
        },
        "fund:006128": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006128.html"
        },
        "fund:006371": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006371.html"
        },
        "fund:166011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166011.html"
        },
        "fund:163803": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163803.html"
        },
        "fund:519679": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519679.html"
        },
        "fund:161729": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161729.html"
        },
        "fund:470008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470008.html"
        },
        "fund:121005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121005.html"
        },
        "fund:519670": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519670.html"
        },
        "fund:150103": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_150103.html"
        },
        "fund:630010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630010.html"
        },
        "fund:180018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180018.html"
        },
        "fund:003069": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003069.html"
        },
        "fund:005911": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005911.html"
        },
        "fund:519150": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519150.html"
        },
        "fund:001875": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001875.html"
        },
        "fund:002190": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002190.html"
        },
        "fund:000849": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
        },
        "fund:519018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
        },
        "fund:020010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020010.html"
        },
        "fund:001616": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001616.html"
        },
        "fund:002620": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002620.html"
        },
        "fund:160512": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160512.html"
        },
        "fund:001171": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001171.html"
        },
        "fund:160624": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160624.html"
        },
        "fund:001009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001009.html"
        },
        "fund:005544": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005544.html"
        },
        "fund:004812": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004812.html"
        },
        "fund:260108": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260108.html"
        },
        "fund:005680": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
        },
        "fund:519714": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519714.html"
        },
        "fund:660012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660012.html"
        },
        "fund:002011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002011.html"
        },
        "fund:001043": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001043.html"
        },
        "fund:001490": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001490.html"
        },
        "fund:360001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360001.html"
        },
        "fund:460005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
        },
        "fund:070022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070022.html"
        },
        "fund:110022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110022.html"
        },
        "fund:004263": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004263.html"
        },
        "fund:001852": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001852.html"
        },
        "fund:001790": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001790.html"
        },
        "fund:320006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320006.html"
        },
        "fund:006218": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006218.html"
        },
        "fund:200001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
        },
        "fund:163302": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163302.html"
        },
        "fund:519025": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519025.html"
        },
        "fund:320022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320022.html"
        },
        "fund:240009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240009.html"
        },
        "fund:007139": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007139.html"
        },
        "fund:002168": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002168.html"
        },
        "fund:163110": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163110.html"
        },
        "fund:070006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070006.html"
        },
        "fund:519692": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519692.html"
        },
        "fund:229002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_229002.html"
        },
        "fund:000566": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000566.html"
        },
        "fund:070001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070001.html"
        },
        "fund:002562": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002562.html"
        },
        "fund:005968": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005968.html"
        },
        "fund:100029": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100029.html"
        },
        "fund:040005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040005.html"
        },
        "fund:519655": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519655.html"
        },
        "fund:200007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200007.html"
        },
        "fund:398011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398011.html"
        },
        "fund:005927": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005927.html"
        },
        "fund:002300": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002300.html"
        },
        "fund:000711": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
        },
        "fund:005303": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005303.html"
        },
        "fund:630015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630015.html"
        },
        "fund:003745": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003745.html"
        },
        "fund:519068": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519068.html"
        },
        "fund:020003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020003.html"
        },
        "fund:398001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398001.html"
        },
        "fund:519690": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519690.html"
        },
        "fund:000924": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
        },
        "fund:470021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470021.html"
        },
        "fund:000452": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000452.html"
        },
        "fund:000220": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000220.html"
        },
        "fund:210003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210003.html"
        },
        "fund:001298": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001298.html"
        },
        "fund:233007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233007.html"
        },
        "fund:001417": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001417.html"
        },
        "fund:530011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530011.html"
        },
        "fund:530001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530001.html"
        },
        "fund:001542": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001542.html"
        },
        "fund:000339": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000339.html"
        },
        "fund:005402": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005402.html"
        },
        "fund:340008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340008.html"
        },
        "fund:003984": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003984.html"
        },
        "fund:000523": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000523.html"
        },
        "fund:007484": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007484.html"
        },
        "fund:163801": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163801.html"
        },
        "fund:379010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
        },
        "fund:340007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340007.html"
        },
        "fund:519001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519001.html"
        },
        "fund:006769": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006769.html"
        },
        "fund:213001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
        },
        "fund:270005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270005.html"
        },
        "fund:001951": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001951.html"
        },
        "fund:080012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080012.html"
        },
        "fund:310308": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310308.html"
        },
        "fund:270023": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270023.html"
        },
        "fund:007280": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007280.html"
        },
        "fund:007937": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007937.html"
        },
        "fund:165520": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165520.html"
        },
        "fund:340006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340006.html"
        },
        "fund:540012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540012.html"
        },
        "fund:161715": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161715.html"
        },
        "fund:160221": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160221.html"
        },
        "fund:007817": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007817.html"
        },
        "fund:007431": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007431.html"
        },
        "fund:006748": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006748.html"
        },
        "fund:003359": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003359.html"
        },
        "fund:006729": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006729.html"
        },
        "fund:007300": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007300.html"
        },
        "fund:501060": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501060.html"
        },
        "fund:004788": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004788.html"
        },
        "fund:501059": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501059.html"
        },
        "fund:519677": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
        },
        "fund:160517": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160517.html"
        },
        "fund:001759": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001759.html"
        },
        "fund:000368": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000368.html"
        },
        "fund:161631": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161631.html"
        },
        "fund:006034": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006034.html"
        },
        "fund:165312": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165312.html"
        },
        "fund:161217": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161217.html"
        },
        "fund:006165": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006165.html"
        },
        "fund:501025": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501025.html"
        },
        "fund:007466": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007466.html"
        },
        "fund:006809": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006809.html"
        },
        "fund:001617": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001617.html"
        },
        "fund:161724": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161724.html"
        },
        "fund:007593": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007593.html"
        },
        "fund:161037": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161037.html"
        },
        "fund:007751": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007751.html"
        },
        "fund:160620": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160620.html"
        },
        "fund:007873": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007873.html"
        },
        "fund:163116": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163116.html"
        },
        "fund:160626": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160626.html"
        },
        "fund:000835": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000835.html"
        },
        "fund:090010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090010.html"
        },
        "fund:110003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110003.html"
        },
        "fund:217019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217019.html"
        },
        "fund:320010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320010.html"
        },
        "fund:519671": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519671.html"
        },
        "fund:006909": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006909.html"
        },
        "fund:007664": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007664.html"
        },
        "fund:240016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240016.html"
        },
        "fund:160137": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160137.html"
        },
        "fund:000172": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000172.html"
        },
        "fund:001397": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001397.html"
        },
        "fund:007474": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007474.html"
        },
        "fund:002900": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002900.html"
        },
        "fund:160222": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160222.html"
        },
        "fund:001426": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001426.html"
        },
        "fund:160806": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160806.html"
        },
        "fund:110021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110021.html"
        },
        "fund:006341": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006341.html"
        },
        "fund:007737": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007737.html"
        },
        "fund:161725": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161725.html"
        },
        "fund:161607": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161607.html"
        },
        "fund:501057": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501057.html"
        },
        "fund:217016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217016.html"
        },
        "fund:180003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180003.html"
        },
        "fund:161604": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161604.html"
        },
        "fund:040002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040002.html"
        },
        "fund:515880": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515880.html"
        },
        "fund:515050": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515050.html"
        },
        "fund:512190": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512190.html"
        },
        "fund:512890": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512890.html"
        },
        "fund:512480": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512480.html"
        },
        "fund:515000": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515000.html"
        },
        "fund:513880": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513880.html"
        },
        "fund:512760": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512760.html"
        },
        "fund:512220": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512220.html"
        },
        "fund:513800": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513800.html"
        },
        "fund:512040": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512040.html"
        },
        "fund:159968": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159968.html"
        },
        "fund:512770": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
        },
        "fund:159909": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159909.html"
        },
        "fund:159967": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159967.html"
        },
        "fund:512090": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512090.html"
        },
        "fund:510180": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
        },
        "fund:159901": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159901.html"
        },
        "fund:159973": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159973.html"
        },
        "fund:512600": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512600.html"
        },
        "fund:510630": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510630.html"
        },
        "fund:159915": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159915.html"
        },
        "fund:000047": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
        },
        "fund:110017": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110017.html"
        },
        "fund:000143": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000143.html"
        },
        "fund:630007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630007.html"
        },
        "fund:005273": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005273.html"
        },
        "fund:005717": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005717.html"
        },
        "fund:720003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720003.html"
        },
        "fund:003092": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003092.html"
        },
        "fund:001257": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001257.html"
        },
        "fund:630009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630009.html"
        },
        "fund:001751": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001751.html"
        },
        "fund:002405": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002405.html"
        },
        "fund:004427": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004427.html"
        },
        "fund:360013": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360013.html"
        },
        "fund:000385": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000385.html"
        },
        "fund:003133": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
        },
        "fund:161115": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161115.html"
        },
        "fund:162210": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162210.html"
        },
        "fund:005121": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
        },
        "fund:519162": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519162.html"
        },
        "fund:000171": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000171.html"
        },
        "fund:000973": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000973.html"
        },
        "fund:217008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217008.html"
        },
        "fund:110027": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110027.html"
        },
        "fund:005908": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005908.html"
        },
        "fund:206018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206018.html"
        },
        "fund:100018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100018.html"
        },
        "fund:002969": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002969.html"
        },
        "fund:003401": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003401.html"
        },
        "fund:610008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_610008.html"
        },
        "fund:002459": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002459.html"
        },
        "fund:003504": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003504.html"
        },
        "fund:217024": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217024.html"
        },
        "fund:202105": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202105.html"
        },
        "fund:110008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110008.html"
        },
        "fund:002351": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002351.html"
        },
        "fund:005301": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005301.html"
        },
        "fund:110035": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110035.html"
        },
        "fund:121012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121012.html"
        },
        "fund:000118": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000118.html"
        },
        "fund:161908": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161908.html"
        },
        "fund:519669": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519669.html"
        },
        "fund:000668": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000668.html"
        },
        "fund:202107": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202107.html"
        },
        "fund:217022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217022.html"
        },
        "fund:000130": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000130.html"
        },
        "fund:360008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360008.html"
        },
        "fund:000014": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
        },
        "fund:000184": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000184.html"
        },
        "fund:320021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320021.html"
        },
        "fund:470058": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470058.html"
        },
        "fund:160513": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160513.html"
        },
        "fund:100035": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100035.html"
        },
        "fund:240003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240003.html"
        },
        "fund:380009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_380009.html"
        },
        "fund:050023": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050023.html"
        },
        "fund:240018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240018.html"
        },
        "fund:000406": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000406.html"
        },
        "fund:040012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040012.html"
        },
        "fund:320004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320004.html"
        },
        "fund:000122": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
        },
        "fund:165517": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165517.html"
        },
        "fund:240012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240012.html"
        },
        "fund:161010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161010.html"
        },
        "fund:128112": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_128112.html"
        },
        "fund:420102": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420102.html"
        },
        "fund:040022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040022.html"
        },
        "fund:050011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050011.html"
        },
        "fund:485111": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485111.html"
        },
        "fund:470018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470018.html"
        },
        "fund:163005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163005.html"
        },
        "fund:100058": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100058.html"
        },
        "fund:590009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590009.html"
        },
        "fund:161019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161019.html"
        },
        "fund:519680": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519680.html"
        },
        "fund:217023": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217023.html"
        },
        "fund:050111": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050111.html"
        },
        "fund:100037": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100037.html"
        },
        "fund:485107": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
        },
        "fund:000189": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000189.html"
        },
        "fund:164703": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
        },
        "fund:000254": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000254.html"
        },
        "fund:165509": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165509.html"
        },
        "fund:163819": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163819.html"
        },
        "fund:001862": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001862.html"
        },
        "fund:340009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340009.html"
        },
        "fund:530017": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530017.html"
        },
        "fund:530020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530020.html"
        },
        "fund:164208": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164208.html"
        },
        "fund:121009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121009.html"
        },
        "fund:160618": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160618.html"
        },
        "fund:700005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700005.html"
        },
        "fund:090002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090002.html"
        },
        "fund:217011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217011.html"
        },
        "fund:217018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217018.html"
        },
        "fund:164210": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164210.html"
        },
        "fund:161015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161015.html"
        },
        "fund:750002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750002.html"
        },
        "fund:001001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001001.html"
        },
        "fund:000107": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000107.html"
        },
        "fund:070005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070005.html"
        },
        "fund:163811": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163811.html"
        },
        "fund:530008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530008.html"
        },
        "fund:092002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_092002.html"
        },
        "fund:040009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040009.html"
        },
        "fund:001003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001003.html"
        },
        "fund:161626": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161626.html"
        },
        "fund:519030": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519030.html"
        },
        "fund:233005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233005.html"
        },
        "fund:180015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180015.html"
        },
        "fund:400027": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400027.html"
        },
        "fund:485105": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
        },
        "fund:070015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070015.html"
        },
        "fund:002738": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002738.html"
        },
        "fund:288102": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288102.html"
        },
        "fund:450005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450005.html"
        },
        "fund:690002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690002.html"
        },
        "fund:675011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_675011.html"
        },
        "fund:162105": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162105.html"
        },
        "fund:519726": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519726.html"
        },
        "fund:166010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166010.html"
        },
        "fund:163003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163003.html"
        },
        "fund:100051": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100051.html"
        },
        "fund:161505": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161505.html"
        },
        "fund:513310": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
        },
        "fund:018993": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018993.html"
        },
        "fund:017102": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017102.html"
        },
        "fund:561980": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561980.html"
        },
        "fund:159516": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159516.html"
        },
        "fund:018000": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018000.html"
        },
        "fund:018876": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018876.html"
        },
        "fund:159695": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159695.html"
        },
        "fund:018504": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
        },
        "fund:159511": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159511.html"
        },
        "fund:011891": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011891.html"
        },
        "fund:017828": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017828.html"
        },
        "fund:017490": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
        },
        "fund:014727": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014727.html"
        },
        "fund:017488": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017488.html"
        },
        "fund:588200": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588200.html"
        },
        "fund:017746": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017746.html"
        },
        "fund:015368": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015368.html"
        },
        "fund:019071": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
        },
        "fund:588290": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588290.html"
        },
        "fund:019228": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019228.html"
        },
        "fund:010115": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010115.html"
        },
        "fund:018287": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018287.html"
        },
        "fund:016500": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016500.html"
        },
        "fund:009049": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
        },
        "fund:588110": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588110.html"
        },
        "fund:017559": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017559.html"
        },
        "fund:016558": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
        },
        "fund:563010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563010.html"
        },
        "fund:017469": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017469.html"
        },
        "fund:018442": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
        },
        "fund:588020": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588020.html"
        },
        "fund:014854": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014854.html"
        },
        "fund:017794": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017794.html"
        },
        "fund:009707": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009707.html"
        },
        "fund:014915": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014915.html"
        },
        "fund:013840": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013840.html"
        },
        "fund:018411": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018411.html"
        },
        "fund:562660": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562660.html"
        },
        "fund:017639": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017639.html"
        },
        "fund:017801": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017801.html"
        },
        "fund:159665": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159665.html"
        },
        "fund:014736": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014736.html"
        },
        "fund:008326": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008326.html"
        },
        "fund:018177": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018177.html"
        },
        "fund:016485": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016485.html"
        },
        "fund:159519": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159519.html"
        },
        "fund:018300": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018300.html"
        },
        "fund:013107": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013107.html"
        },
        "fund:017573": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
        },
        "fund:018611": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018611.html"
        },
        "fund:018868": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018868.html"
        },
        "fund:008988": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008988.html"
        },
        "fund:015967": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015967.html"
        },
        "fund:014611": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014611.html"
        },
        "fund:588460": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588460.html"
        },
        "fund:014341": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014341.html"
        },
        "fund:017075": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
        },
        "fund:017644": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017644.html"
        },
        "fund:016237": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016237.html"
        },
        "fund:159667": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159667.html"
        },
        "fund:588260": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
        },
        "fund:011369": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011369.html"
        },
        "fund:008657": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008657.html"
        },
        "fund:017086": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017086.html"
        },
        "fund:013721": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013721.html"
        },
        "fund:016370": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016370.html"
        },
        "fund:017960": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017960.html"
        },
        "fund:016372": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016372.html"
        },
        "fund:588030": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588030.html"
        },
        "fund:588220": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588220.html"
        },
        "fund:017744": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017744.html"
        },
        "fund:159690": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159690.html"
        },
        "fund:159663": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159663.html"
        },
        "fund:016729": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016729.html"
        },
        "fund:009931": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009931.html"
        },
        "fund:017737": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017737.html"
        },
        "fund:008009": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008009.html"
        },
        "fund:588190": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588190.html"
        },
        "fund:009189": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009189.html"
        },
        "fund:018294": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018294.html"
        },
        "fund:013369": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013369.html"
        },
        "fund:159811": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159811.html"
        },
        "fund:017192": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017192.html"
        },
        "fund:010761": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010761.html"
        },
        "fund:588120": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588120.html"
        },
        "fund:164212": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164212.html"
        },
        "fund:018167": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
        },
        "fund:588100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588100.html"
        },
        "fund:007872": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007872.html"
        },
        "fund:007305": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
        },
        "fund:015096": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015096.html"
        },
        "fund:018325": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018325.html"
        },
        "fund:016157": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016157.html"
        },
        "fund:018194": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
        },
        "fund:018124": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
        },
        "fund:010391": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010391.html"
        },
        "fund:159532": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159532.html"
        },
        "fund:008980": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
        },
        "fund:017723": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017723.html"
        },
        "fund:011144": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011144.html"
        },
        "fund:018122": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018122.html"
        },
        "fund:009891": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009891.html"
        },
        "fund:016507": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016507.html"
        },
        "fund:009062": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009062.html"
        },
        "fund:014807": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014807.html"
        },
        "fund:501099": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
        },
        "fund:014191": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014191.html"
        },
        "fund:008528": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008528.html"
        },
        "fund:013238": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013238.html"
        },
        "fund:009644": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009644.html"
        },
        "fund:014023": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014023.html"
        },
        "fund:009008": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009008.html"
        },
        "fund:506009": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_506009.html"
        },
        "fund:510300": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510300.html"
        },
        "fund:000961": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000961.html"
        },
        "fund:510050": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510050.html"
        },
        "fund:510500": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
        },
        "fund:512100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512100.html"
        },
        "fund:563300": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563300.html"
        },
        "fund:159338": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159338.html"
        },
        "fund:512010": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
        },
        "fund:512170": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
        },
        "fund:159992": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159992.html"
        },
        "fund:512290": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512290.html"
        },
        "fund:512800": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
        },
        "fund:512000": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512000.html"
        },
        "fund:512200": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512200.html"
        },
        "fund:159928": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159928.html"
        },
        "fund:159996": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159996.html"
        },
        "fund:515170": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515170.html"
        },
        "fund:512690": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512690.html"
        },
        "fund:159995": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159995.html"
        },
        "fund:159998": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159998.html"
        },
        "fund:515230": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515230.html"
        },
        "fund:516510": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516510.html"
        },
        "fund:515070": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515070.html"
        },
        "fund:159869": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159869.html"
        },
        "fund:512660": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512660.html"
        },
        "fund:516800": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516800.html"
        },
        "fund:516110": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516110.html"
        },
        "fund:515400": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515400.html"
        },
        "fund:515790": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515790.html"
        },
        "fund:515700": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515700.html"
        },
        "fund:159755": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159755.html"
        },
        "fund:516160": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516160.html"
        },
        "fund:516150": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516150.html"
        },
        "fund:512400": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512400.html"
        },
        "fund:515210": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515210.html"
        },
        "fund:516220": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516220.html"
        },
        "fund:515220": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515220.html"
        },
        "fund:561360": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561360.html"
        },
        "fund:159666": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159666.html"
        },
        "fund:516970": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516970.html"
        },
        "fund:561170": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561170.html"
        },
        "fund:562510": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562510.html"
        },
        "fund:516550": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516550.html"
        },
        "fund:512450": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
        },
        "fund:159787": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159787.html"
        },
        "fund:515150": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
        },
        "fund:512580": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512580.html"
        },
        "fund:516070": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516070.html"
        },
        "fund:515250": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515250.html"
        },
        "fund:159611": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159611.html"
        },
        "fund:518880": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_518880.html"
        },
        "fund:159937": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159937.html"
        },
        "fund:159985": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159985.html"
        },
        "fund:511010": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_511010.html"
        },
        "fund:562360": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562360.html"
        },
        "fund:159593": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159593.html"
        },
        "fund:512070": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
        },
        "fund:000071": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000071.html"
        },
        "fund:000179": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000179.html"
        },
        "fund:000369": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000369.html"
        },
        "fund:000614": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000614.html"
        },
        "fund:001092": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001092.html"
        },
        "fund:004243": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004243.html"
        },
        "fund:005613": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
        },
        "fund:005675": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005675.html"
        },
        "fund:005676": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005676.html"
        },
        "fund:006075": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006075.html"
        },
        "fund:006263": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006263.html"
        },
        "fund:006327": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006327.html"
        },
        "fund:006328": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006328.html"
        },
        "fund:006381": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006381.html"
        },
        "fund:006479": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006479.html"
        },
        "fund:007844": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007844.html"
        },
        "fund:008401": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008401.html"
        },
        "fund:008706": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008706.html"
        },
        "fund:008971": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008971.html"
        },
        "fund:009225": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009225.html"
        },
        "fund:009226": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009226.html"
        },
        "fund:009975": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009975.html"
        },
        "fund:010789": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010789.html"
        },
        "fund:012348": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012348.html"
        },
        "fund:012349": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012349.html"
        },
        "fund:012570": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012570.html"
        },
        "fund:012571": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012571.html"
        },
        "fund:012752": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012752.html"
        },
        "fund:012804": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012804.html"
        },
        "fund:012805": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012805.html"
        },
        "fund:012860": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012860.html"
        },
        "fund:012864": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012864.html"
        },
        "fund:012866": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012866.html"
        },
        "fund:012868": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012868.html"
        },
        "fund:012870": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012870.html"
        },
        "fund:012979": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012979.html"
        },
        "fund:012980": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012980.html"
        },
        "fund:013127": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013127.html"
        },
        "fund:013128": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013128.html"
        },
        "fund:013171": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013171.html"
        },
        "fund:013172": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013172.html"
        },
        "fund:013308": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013308.html"
        },
        "fund:013309": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013309.html"
        },
        "fund:013402": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013402.html"
        },
        "fund:013403": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013403.html"
        },
        "fund:013945": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013945.html"
        },
        "fund:014424": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014424.html"
        },
        "fund:014425": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014425.html"
        },
        "fund:014438": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014438.html"
        },
        "fund:014439": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014439.html"
        },
        "fund:014978": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014978.html"
        },
        "fund:014982": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014982.html"
        },
        "fund:015016": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015016.html"
        },
        "fund:015282": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015282.html"
        },
        "fund:015283": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015283.html"
        },
        "fund:015300": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015300.html"
        },
        "fund:015310": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015310.html"
        },
        "fund:015311": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
        },
        "fund:015546": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015546.html"
        },
        "fund:016057": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016057.html"
        },
        "fund:016278": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016278.html"
        },
        "fund:016280": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016280.html"
        },
        "fund:016453": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016453.html"
        },
        "fund:016470": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016470.html"
        },
        "fund:016533": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016533.html"
        },
        "fund:016970": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016970.html"
        },
        "fund:016971": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016971.html"
        },
        "fund:017028": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017028.html"
        },
        "fund:017030": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017030.html"
        },
        "fund:017093": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017093.html"
        },
        "fund:017895": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017895.html"
        },
        "fund:018044": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018044.html"
        },
        "fund:018065": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018065.html"
        },
        "fund:018078": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018078.html"
        },
        "fund:018079": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018079.html"
        },
        "fund:018200": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018200.html"
        },
        "fund:018201": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018201.html"
        },
        "fund:018432": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018432.html"
        },
        "fund:018433": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018433.html"
        },
        "fund:018475": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018475.html"
        },
        "fund:018476": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018476.html"
        },
        "fund:018523": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018523.html"
        },
        "fund:018524": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018524.html"
        },
        "fund:018577": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018577.html"
        },
        "fund:018578": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
        },
        "fund:018738": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018738.html"
        },
        "fund:018851": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018851.html"
        },
        "fund:018853": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
        },
        "fund:018967": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018967.html"
        },
        "fund:019102": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019102.html"
        },
        "fund:019103": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019103.html"
        },
        "fund:019118": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019118.html"
        },
        "fund:019173": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
        },
        "fund:019305": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019305.html"
        },
        "fund:019442": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
        },
        "fund:019454": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019454.html"
        },
        "fund:019455": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019455.html"
        },
        "fund:019495": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
        },
        "fund:019525": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019525.html"
        },
        "fund:019548": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019548.html"
        },
        "fund:019670": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019670.html"
        },
        "fund:019671": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
        },
        "fund:019736": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019736.html"
        },
        "fund:019737": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019737.html"
        },
        "fund:019936": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019936.html"
        },
        "fund:019937": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019937.html"
        },
        "fund:020515": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020515.html"
        },
        "fund:020516": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020516.html"
        },
        "fund:020621": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020621.html"
        },
        "fund:020622": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020622.html"
        },
        "fund:020634": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
        },
        "fund:020635": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
        },
        "fund:020712": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020712.html"
        },
        "fund:020713": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020713.html"
        },
        "fund:020743": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020743.html"
        },
        "fund:020744": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020744.html"
        },
        "fund:020988": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020988.html"
        },
        "fund:020989": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020989.html"
        },
        "fund:021000": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021000.html"
        },
        "fund:021044": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021044.html"
        },
        "fund:021045": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021045.html"
        },
        "fund:021053": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
        },
        "fund:021189": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021189.html"
        },
        "fund:021190": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021190.html"
        },
        "fund:021539": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021539.html"
        },
        "fund:021540": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021540.html"
        },
        "fund:021583": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021583.html"
        },
        "fund:021584": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021584.html"
        },
        "fund:021633": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021633.html"
        },
        "fund:021634": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021634.html"
        },
        "fund:021658": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021658.html"
        },
        "fund:021659": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021659.html"
        },
        "fund:021773": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021773.html"
        },
        "fund:021778": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021778.html"
        },
        "fund:021838": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021838.html"
        },
        "fund:022005": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022005.html"
        },
        "fund:022121": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022121.html"
        },
        "fund:022122": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022122.html"
        },
        "fund:022325": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022325.html"
        },
        "fund:022326": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
        },
        "fund:022525": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022525.html"
        },
        "fund:022647": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022647.html"
        },
        "fund:022664": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022664.html"
        },
        "fund:022680": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022680.html"
        },
        "fund:022681": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022681.html"
        },
        "fund:023034": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023034.html"
        },
        "fund:023035": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023035.html"
        },
        "fund:023073": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023073.html"
        },
        "fund:023074": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023074.html"
        },
        "fund:023242": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023242.html"
        },
        "fund:023243": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023243.html"
        },
        "fund:023373": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023373.html"
        },
        "fund:023422": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023422.html"
        },
        "fund:023763": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023763.html"
        },
        "fund:023764": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023764.html"
        },
        "fund:024055": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024055.html"
        },
        "fund:024056": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024056.html"
        },
        "fund:024148": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024148.html"
        },
        "fund:024149": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024149.html"
        },
        "fund:024166": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024166.html"
        },
        "fund:024167": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024167.html"
        },
        "fund:024237": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024237.html"
        },
        "fund:024393": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024393.html"
        },
        "fund:024394": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024394.html"
        },
        "fund:025330": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_025330.html"
        },
        "fund:026206": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026206.html"
        },
        "fund:026207": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026207.html"
        },
        "fund:026534": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026534.html"
        },
        "fund:026535": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026535.html"
        },
        "fund:027164": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027164.html"
        },
        "fund:027165": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027165.html"
        },
        "fund:027765": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027765.html"
        },
        "fund:027766": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027766.html"
        },
        "fund:110031": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110031.html"
        },
        "fund:118002": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_118002.html"
        },
        "fund:158042": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_158042.html"
        },
        "fund:159100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159100.html"
        },
        "fund:159202": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159202.html"
        },
        "fund:159303": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159303.html"
        },
        "fund:159329": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159329.html"
        },
        "fund:159502": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159502.html"
        },
        "fund:159518": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159518.html"
        },
        "fund:159529": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159529.html"
        },
        "fund:159557": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159557.html"
        },
        "fund:159561": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159561.html"
        },
        "fund:159605": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159605.html"
        },
        "fund:159607": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159607.html"
        },
        "fund:159615": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159615.html"
        },
        "fund:159687": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159687.html"
        },
        "fund:159688": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159688.html"
        },
        "fund:159699": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159699.html"
        },
        "fund:159740": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
        },
        "fund:159741": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159741.html"
        },
        "fund:159742": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159742.html"
        },
        "fund:159747": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159747.html"
        },
        "fund:159750": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159750.html"
        },
        "fund:159822": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159822.html"
        },
        "fund:159850": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159850.html"
        },
        "fund:159866": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159866.html"
        },
        "fund:159892": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159892.html"
        },
        "fund:159920": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159920.html"
        },
        "fund:160140": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160140.html"
        },
        "fund:160141": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160141.html"
        },
        "fund:160416": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160416.html"
        },
        "fund:160717": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160717.html"
        },
        "fund:160924": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160924.html"
        },
        "fund:161124": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161124.html"
        },
        "fund:161126": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161126.html"
        },
        "fund:161127": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161127.html"
        },
        "fund:161128": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161128.html"
        },
        "fund:161831": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161831.html"
        },
        "fund:162411": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162411.html"
        },
        "fund:162415": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162415.html"
        },
        "fund:164705": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164705.html"
        },
        "fund:164906": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164906.html"
        },
        "fund:510900": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510900.html"
        },
        "fund:513000": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513000.html"
        },
        "fund:513010": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
        },
        "fund:513030": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
        },
        "fund:513050": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513050.html"
        },
        "fund:513060": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513060.html"
        },
        "fund:513080": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513080.html"
        },
        "fund:513120": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513120.html"
        },
        "fund:513130": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513130.html"
        },
        "fund:513140": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513140.html"
        },
        "fund:513170": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
        },
        "fund:513180": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513180.html"
        },
        "fund:513210": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
        },
        "fund:513220": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513220.html"
        },
        "fund:513260": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513260.html"
        },
        "fund:513280": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513280.html"
        },
        "fund:513330": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513330.html"
        },
        "fund:513350": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513350.html"
        },
        "fund:513360": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513360.html"
        },
        "fund:513380": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
        },
        "fund:513400": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513400.html"
        },
        "fund:513520": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513520.html"
        },
        "fund:513530": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513530.html"
        },
        "fund:513580": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
        },
        "fund:513730": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
        },
        "fund:513810": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513810.html"
        },
        "fund:513890": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513890.html"
        },
        "fund:513950": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513950.html"
        },
        "fund:513970": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513970.html"
        },
        "fund:520500": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520500.html"
        },
        "fund:520520": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
        },
        "fund:520570": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520570.html"
        },
        "fund:520580": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520580.html"
        },
        "fund:520590": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520590.html"
        },
        "fund:520830": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520830.html"
        },
        "fund:520870": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520870.html"
        },
        "fund:520920": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520920.html"
        },
        "fund:539003": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539003.html"
        },
        "fund:019710": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019710.html"
        },
        "fund:050025": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050025.html"
        },
        "fund:161125": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161125.html"
        },
        "fund:018064": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018064.html"
        },
        "fund:096001": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_096001.html"
        },
        "fund:017641": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
        },
        "fund:007721": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
        },
        "fund:513500": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513500.html"
        },
        "fund:159655": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159655.html"
        },
        "fund:159612": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159612.html"
        },
        "fund:513650": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
        },
        "fund:160213": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160213.html"
        },
        "fund:270042": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270042.html"
        },
        "fund:040046": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040046.html"
        },
        "fund:000834": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
        },
        "fund:161130": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161130.html"
        },
        "fund:539001": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539001.html"
        },
        "fund:015299": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
        },
        "fund:016055": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
        },
        "fund:016532": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016532.html"
        },
        "fund:016452": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
        },
        "fund:018043": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018043.html"
        },
        "fund:019172": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019172.html"
        },
        "fund:019547": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019547.html"
        },
        "fund:019524": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019524.html"
        },
        "fund:018966": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018966.html"
        },
        "fund:019441": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019441.html"
        },
        "fund:017091": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017091.html"
        },
        "fund:017894": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
        },
        "fund:017436": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
        },
        "fund:513100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513100.html"
        },
        "fund:159941": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159941.html"
        },
        "fund:513300": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513300.html"
        },
        "fund:513390": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513390.html"
        },
        "fund:513110": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
        },
        "fund:159660": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159660.html"
        },
        "fund:159501": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159501.html"
        },
        "fund:159659": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159659.html"
        },
        "fund:159513": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159513.html"
        },
        "fund:159696": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159696.html"
        },
        "fund:159632": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159632.html"
        },
        "fund:513870": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513870.html"
        },
        "fund:159509": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159509.html"
        },
        "fund:513290": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
        },
        "fund:519981": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519981.html"
        },
        "fund:513850": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
        },
        "fund:159577": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-29",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159577.html"
        },
        "fund:002236": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002236.html"
        },
        "fund:006593": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006593.html"
        },
        "fund:003016": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003016.html"
        },
        "fund:005994": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
        },
        "fund:003986": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003986.html"
        },
        "fund:006048": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006048.html"
        },
        "fund:001050": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
        },
        "fund:007028": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007028.html"
        },
        "fund:004945": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004945.html"
        },
        "fund:006611": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
        },
        "fund:006214": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
        },
        "fund:002311": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002311.html"
        },
        "fund:006682": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006682.html"
        },
        "fund:161017": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161017.html"
        },
        "fund:001556": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001556.html"
        },
        "fund:162216": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162216.html"
        },
        "fund:000478": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
        },
        "fund:673100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673100.html"
        },
        "fund:000656": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000656.html"
        },
        "fund:001074": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001074.html"
        },
        "fund:003015": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003015.html"
        },
        "fund:166802": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166802.html"
        },
        "fund:007044": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
        },
        "fund:310318": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310318.html"
        },
        "fund:163407": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163407.html"
        },
        "fund:162213": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162213.html"
        },
        "fund:001015": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
        },
        "fund:000312": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000312.html"
        },
        "fund:007275": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
        },
        "fund:050002": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050002.html"
        },
        "fund:160807": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160807.html"
        },
        "fund:165310": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165310.html"
        },
        "fund:519116": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519116.html"
        },
        "fund:000311": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000311.html"
        },
        "fund:002310": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002310.html"
        },
        "fund:000512": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000512.html"
        },
        "fund:160706": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160706.html"
        },
        "fund:110030": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110030.html"
        },
        "fund:200002": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200002.html"
        },
        "fund:161121": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161121.html"
        },
        "fund:161723": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161723.html"
        },
        "fund:161029": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161029.html"
        },
        "fund:005788": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005788.html"
        },
        "fund:217027": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217027.html"
        },
        "fund:161039": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161039.html"
        },
        "fund:005313": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005313.html"
        },
        "fund:004194": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004194.html"
        },
        "fund:005561": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
        },
        "fund:161907": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161907.html"
        },
        "fund:100032": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100032.html"
        },
        "fund:213010": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213010.html"
        },
        "fund:519100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519100.html"
        },
        "fund:163808": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163808.html"
        },
        "fund:410008": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
        },
        "fund:310398": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310398.html"
        },
        "fund:006248": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006248.html"
        },
        "fund:050021": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050021.html"
        },
        "fund:001879": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001879.html"
        },
        "fund:110026": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110026.html"
        },
        "fund:161613": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161613.html"
        },
        "fund:001420": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001420.html"
        },
        "fund:159977": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159977.html"
        },
        "fund:159957": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159957.html"
        },
        "fund:159971": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159971.html"
        },
        "fund:159958": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159958.html"
        },
        "fund:159964": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159964.html"
        },
        "fund:159961": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159961.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-12-30",
          "sourceUrl": null
        }
      },
      "navUpdated": 2,
      "navWarnings": {},
      "returnsUpdated": 47,
      "returnsRetained": {
        "001668": "本次曲线缺已核验收益窗口，保留原收益及其日期",
        "100055": "本次曲线缺已核验收益窗口，保留原收益及其日期",
        "160723": "本次曲线缺已核验收益窗口，保留原收益及其日期",
        "161129": "本次曲线缺已核验收益窗口，保留原收益及其日期",
        "002891": "本次曲线缺已核验收益窗口，保留原收益及其日期",
        "006150": "本次曲线缺已核验收益窗口，保留原收益及其日期"
      },
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2027-01-01T01:31:18+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "us:SPY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
          },
          "us:VOO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
          },
          "us:IVV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
          },
          "us:SSO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
          },
          "us:UPRO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
          },
          "us:QQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
          },
          "us:QQQM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
          },
          "us:QLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
          },
          "us:TQQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
          },
          "us:VTI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
          },
          "us:VXUS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
          },
          "us:SCHG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
          },
          "us:QUAL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
          },
          "us:SCHD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
          },
          "us:VGT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
          },
          "us:XLK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
          },
          "us:SOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
          },
          "us:SMH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
          },
          "us:USD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
          },
          "us:SOXL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
          },
          "us:QQQI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
          },
          "us:SPYI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
          },
          "us:QYLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
          },
          "us:JEPI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
          },
          "us:JEPQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
          },
          "us:SPMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
          },
          "us:MTUM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
          },
          "us:XMMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
          },
          "us:FDMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
          },
          "us:BOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
          },
          "us:SGOV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
          },
          "us:SHY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
          },
          "us:IEI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
          },
          "us:IEF": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
          },
          "us:TLH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
          },
          "us:TLT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
          },
          "us:GOVT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
          },
          "us:TIP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
          },
          "stock:AAPL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
          },
          "stock:MSFT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
          },
          "stock:GOOGL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
          },
          "stock:AMZN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
          },
          "stock:META": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
          },
          "stock:AVGO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
          },
          "stock:NFLX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
          },
          "stock:ORCL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
          },
          "stock:CRM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
          },
          "stock:ADBE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
          },
          "stock:INTU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
          },
          "stock:ADP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
          },
          "stock:V": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
          },
          "stock:MA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
          },
          "stock:SPGI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
          },
          "stock:COST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
          },
          "stock:WMT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
          },
          "stock:PG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
          },
          "stock:KO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
          },
          "stock:PEP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
          },
          "stock:MCD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
          },
          "stock:HD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
          },
          "stock:JPM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
          },
          "stock:BRK-B": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
          },
          "stock:LLY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
          },
          "stock:JNJ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
          },
          "stock:ABBV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
          },
          "stock:UNH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
          },
          "stock:ISRG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
          },
          "stock:ABT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
          },
          "stock:XOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
          },
          "stock:CVX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
          },
          "stock:NEE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
          },
          "stock:DUK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
          },
          "stock:PM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
          },
          "stock:O": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
          },
          "stock:VZ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
          },
          "stock:CAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
          },
          "stock:DE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
          },
          "stock:GE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
          },
          "stock:ETN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
          },
          "stock:GEV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
          },
          "stock:AMD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
          },
          "stock:ANET": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
          },
          "stock:PLTR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
          },
          "stock:CRWD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
          },
          "stock:APP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
          },
          "stock:HOOD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
          },
          "stock:ALAB": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
          },
          "stock:TXN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
          },
          "stock:QCOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
          },
          "stock:AMAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
          },
          "stock:LRCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
          },
          "stock:NVDA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
          },
          "stock:TSM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
          },
          "stock:MU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
          },
          "stock:LITE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
          },
          "stock:TSLA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
          },
          "stock:SPCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
          },
          "stock:COHR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
          },
          "stock:RDDT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
          },
          "stock:VRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
          },
          "stock:CDNS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
          },
          "stock:KLAC": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
          },
          "stock:FTNT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
          },
          "stock:NOW": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
          },
          "stock:MCO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
          },
          "stock:MSCI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
          },
          "stock:CTAS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
          },
          "stock:ROP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
          },
          "stock:PH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
          },
          "stock:FAST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
          },
          "stock:CPRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
          },
          "stock:ADSK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
          },
          "stock:JBL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
          },
          "stock:LIN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
          },
          "stock:WM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
          },
          "stock:APH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
          },
          "stock:ODFL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-31",
            "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
          },
          "fund:004685": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004685.html"
          },
          "fund:001437": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001437.html"
          },
          "fund:519196": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519196.html"
          },
          "fund:001323": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001323.html"
          },
          "fund:002910": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002910.html"
          },
          "fund:001856": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001856.html"
          },
          "fund:005094": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005094.html"
          },
          "fund:003598": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003598.html"
          },
          "fund:000940": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
          },
          "fund:001513": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001513.html"
          },
          "fund:519195": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519195.html"
          },
          "fund:005851": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005851.html"
          },
          "fund:002450": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002450.html"
          },
          "fund:006533": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006533.html"
          },
          "fund:001018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001018.html"
          },
          "fund:001076": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001076.html"
          },
          "fund:001564": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001564.html"
          },
          "fund:001194": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001194.html"
          },
          "fund:000390": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000390.html"
          },
          "fund:161912": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161912.html"
          },
          "fund:000480": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000480.html"
          },
          "fund:001678": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001678.html"
          },
          "fund:000628": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000628.html"
          },
          "fund:001322": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001322.html"
          },
          "fund:007346": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007346.html"
          },
          "fund:000979": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000979.html"
          },
          "fund:001917": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001917.html"
          },
          "fund:100039": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100039.html"
          },
          "fund:000411": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000411.html"
          },
          "fund:720001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720001.html"
          },
          "fund:166301": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166301.html"
          },
          "fund:006751": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006751.html"
          },
          "fund:660015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660015.html"
          },
          "fund:002152": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002152.html"
          },
          "fund:001672": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001672.html"
          },
          "fund:007343": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
          },
          "fund:006976": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006976.html"
          },
          "fund:003304": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003304.html"
          },
          "fund:519133": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519133.html"
          },
          "fund:004206": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
          },
          "fund:110001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110001.html"
          },
          "fund:001480": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001480.html"
          },
          "fund:005161": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005161.html"
          },
          "fund:002289": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002289.html"
          },
          "fund:163415": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
          },
          "fund:519212": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519212.html"
          },
          "fund:001208": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001208.html"
          },
          "fund:501079": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501079.html"
          },
          "fund:519702": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519702.html"
          },
          "fund:110013": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110013.html"
          },
          "fund:006195": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006195.html"
          },
          "fund:006502": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006502.html"
          },
          "fund:005660": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
          },
          "fund:006551": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006551.html"
          },
          "fund:007355": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007355.html"
          },
          "fund:001832": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001832.html"
          },
          "fund:002980": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002980.html"
          },
          "fund:005903": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005903.html"
          },
          "fund:166002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166002.html"
          },
          "fund:001048": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001048.html"
          },
          "fund:005310": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005310.html"
          },
          "fund:002833": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002833.html"
          },
          "fund:090018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090018.html"
          },
          "fund:006025": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006025.html"
          },
          "fund:005729": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005729.html"
          },
          "fund:000534": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
          },
          "fund:000242": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
          },
          "fund:002252": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002252.html"
          },
          "fund:004320": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004320.html"
          },
          "fund:470009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470009.html"
          },
          "fund:519003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519003.html"
          },
          "fund:260112": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260112.html"
          },
          "fund:003175": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003175.html"
          },
          "fund:630002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630002.html"
          },
          "fund:501046": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501046.html"
          },
          "fund:002258": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002258.html"
          },
          "fund:001743": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001743.html"
          },
          "fund:004784": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004784.html"
          },
          "fund:002770": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002770.html"
          },
          "fund:002292": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002292.html"
          },
          "fund:180031": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180031.html"
          },
          "fund:000404": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000404.html"
          },
          "fund:040025": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040025.html"
          },
          "fund:090019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090019.html"
          },
          "fund:167002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_167002.html"
          },
          "fund:110009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110009.html"
          },
          "fund:671030": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_671030.html"
          },
          "fund:005914": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005914.html"
          },
          "fund:005819": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
          },
          "fund:006904": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006904.html"
          },
          "fund:007497": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007497.html"
          },
          "fund:003822": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003822.html"
          },
          "fund:000742": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000742.html"
          },
          "fund:001144": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001144.html"
          },
          "fund:000969": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000969.html"
          },
          "fund:006567": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006567.html"
          },
          "fund:001170": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
          },
          "fund:000006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000006.html"
          },
          "fund:006100": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006100.html"
          },
          "fund:000513": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000513.html"
          },
          "fund:004475": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004475.html"
          },
          "fund:000598": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
          },
          "fund:000308": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000308.html"
          },
          "fund:519191": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519191.html"
          },
          "fund:001532": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001532.html"
          },
          "fund:377240": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377240.html"
          },
          "fund:007449": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007449.html"
          },
          "fund:001959": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001959.html"
          },
          "fund:005844": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005844.html"
          },
          "fund:160613": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160613.html"
          },
          "fund:519674": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519674.html"
          },
          "fund:007490": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007490.html"
          },
          "fund:090007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090007.html"
          },
          "fund:519778": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519778.html"
          },
          "fund:001072": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
          },
          "fund:002095": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002095.html"
          },
          "fund:005598": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005598.html"
          },
          "fund:003853": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003853.html"
          },
          "fund:260111": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260111.html"
          },
          "fund:202213": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202213.html"
          },
          "fund:001892": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001892.html"
          },
          "fund:000418": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
          },
          "fund:006265": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006265.html"
          },
          "fund:003857": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003857.html"
          },
          "fund:005119": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005119.html"
          },
          "fund:110005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110005.html"
          },
          "fund:700003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700003.html"
          },
          "fund:519644": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519644.html"
          },
          "fund:161132": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161132.html"
          },
          "fund:501015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501015.html"
          },
          "fund:519181": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519181.html"
          },
          "fund:002160": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002160.html"
          },
          "fund:001287": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001287.html"
          },
          "fund:004814": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004814.html"
          },
          "fund:004616": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004616.html"
          },
          "fund:121010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121010.html"
          },
          "fund:007685": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007685.html"
          },
          "fund:168401": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_168401.html"
          },
          "fund:005299": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005299.html"
          },
          "fund:003624": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003624.html"
          },
          "fund:570008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_570008.html"
          },
          "fund:000574": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000574.html"
          },
          "fund:162201": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162201.html"
          },
          "fund:110029": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110029.html"
          },
          "fund:519185": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
          },
          "fund:020018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020018.html"
          },
          "fund:001718": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001718.html"
          },
          "fund:257070": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257070.html"
          },
          "fund:001725": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001725.html"
          },
          "fund:003293": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
          },
          "fund:000688": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000688.html"
          },
          "fund:020009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
          },
          "fund:004448": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004448.html"
          },
          "fund:002446": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002446.html"
          },
          "fund:050010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050010.html"
          },
          "fund:110012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110012.html"
          },
          "fund:004958": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
          },
          "fund:006624": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006624.html"
          },
          "fund:000259": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000259.html"
          },
          "fund:001071": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001071.html"
          },
          "fund:169103": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169103.html"
          },
          "fund:001216": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001216.html"
          },
          "fund:001753": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001753.html"
          },
          "fund:001410": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001410.html"
          },
          "fund:270028": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270028.html"
          },
          "fund:002229": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002229.html"
          },
          "fund:481001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481001.html"
          },
          "fund:519773": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519773.html"
          },
          "fund:006522": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006522.html"
          },
          "fund:004423": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004423.html"
          },
          "fund:519704": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519704.html"
          },
          "fund:240022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240022.html"
          },
          "fund:310358": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310358.html"
          },
          "fund:004390": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
          },
          "fund:460007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460007.html"
          },
          "fund:005550": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005550.html"
          },
          "fund:002692": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002692.html"
          },
          "fund:000020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000020.html"
          },
          "fund:005962": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005962.html"
          },
          "fund:006081": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006081.html"
          },
          "fund:002281": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002281.html"
          },
          "fund:166001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166001.html"
          },
          "fund:001117": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001117.html"
          },
          "fund:000165": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000165.html"
          },
          "fund:000663": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000663.html"
          },
          "fund:166020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166020.html"
          },
          "fund:001528": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001528.html"
          },
          "fund:003961": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003961.html"
          },
          "fund:002563": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002563.html"
          },
          "fund:202023": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202023.html"
          },
          "fund:320003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320003.html"
          },
          "fund:001536": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001536.html"
          },
          "fund:519688": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519688.html"
          },
          "fund:000828": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000828.html"
          },
          "fund:257020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257020.html"
          },
          "fund:007639": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007639.html"
          },
          "fund:001603": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001603.html"
          },
          "fund:003396": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003396.html"
          },
          "fund:165516": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165516.html"
          },
          "fund:519091": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519091.html"
          },
          "fund:001956": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001956.html"
          },
          "fund:001538": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001538.html"
          },
          "fund:001975": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001975.html"
          },
          "fund:001606": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001606.html"
          },
          "fund:006281": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006281.html"
          },
          "fund:001985": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001985.html"
          },
          "fund:001370": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001370.html"
          },
          "fund:481015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
          },
          "fund:001184": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001184.html"
          },
          "fund:006887": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006887.html"
          },
          "fund:161222": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161222.html"
          },
          "fund:121006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121006.html"
          },
          "fund:000756": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
          },
          "fund:000354": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000354.html"
          },
          "fund:487016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487016.html"
          },
          "fund:090013": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090013.html"
          },
          "fund:000577": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000577.html"
          },
          "fund:519712": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
          },
          "fund:001677": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001677.html"
          },
          "fund:673141": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
          },
          "fund:161225": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161225.html"
          },
          "fund:162204": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162204.html"
          },
          "fund:007146": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007146.html"
          },
          "fund:160916": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160916.html"
          },
          "fund:070027": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070027.html"
          },
          "fund:164205": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164205.html"
          },
          "fund:000717": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
          },
          "fund:001103": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
          },
          "fund:163822": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163822.html"
          },
          "fund:002244": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002244.html"
          },
          "fund:519700": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519700.html"
          },
          "fund:288001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288001.html"
          },
          "fund:519697": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519697.html"
          },
          "fund:000652": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000652.html"
          },
          "fund:000739": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
          },
          "fund:161706": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161706.html"
          },
          "fund:005576": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005576.html"
          },
          "fund:004604": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004604.html"
          },
          "fund:001198": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001198.html"
          },
          "fund:007777": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007777.html"
          },
          "fund:000327": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000327.html"
          },
          "fund:202027": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202027.html"
          },
          "fund:210002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210002.html"
          },
          "fund:004890": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004890.html"
          },
          "fund:580001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580001.html"
          },
          "fund:001167": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001167.html"
          },
          "fund:001667": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001667.html"
          },
          "fund:005821": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005821.html"
          },
          "fund:004818": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
          },
          "fund:163804": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
          },
          "fund:260101": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260101.html"
          },
          "fund:260117": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260117.html"
          },
          "fund:006314": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006314.html"
          },
          "fund:002125": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002125.html"
          },
          "fund:000805": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
          },
          "fund:001664": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001664.html"
          },
          "fund:000462": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000462.html"
          },
          "fund:002407": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002407.html"
          },
          "fund:001070": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001070.html"
          },
          "fund:002256": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002256.html"
          },
          "fund:110023": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110023.html"
          },
          "fund:000586": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000586.html"
          },
          "fund:501075": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
          },
          "fund:501073": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501073.html"
          },
          "fund:001736": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001736.html"
          },
          "fund:002291": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002291.html"
          },
          "fund:240011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
          },
          "fund:110015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110015.html"
          },
          "fund:004138": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
          },
          "fund:375010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_375010.html"
          },
          "fund:000011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000011.html"
          },
          "fund:160603": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160603.html"
          },
          "fund:519089": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519089.html"
          },
          "fund:519766": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519766.html"
          },
          "fund:007353": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007353.html"
          },
          "fund:002597": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002597.html"
          },
          "fund:006879": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006879.html"
          },
          "fund:004450": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004450.html"
          },
          "fund:001898": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001898.html"
          },
          "fund:001302": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001302.html"
          },
          "fund:540010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540010.html"
          },
          "fund:001008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
          },
          "fund:501070": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501070.html"
          },
          "fund:166005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166005.html"
          },
          "fund:002542": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002542.html"
          },
          "fund:005875": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005875.html"
          },
          "fund:161810": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161810.html"
          },
          "fund:001801": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001801.html"
          },
          "fund:001694": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001694.html"
          },
          "fund:000263": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000263.html"
          },
          "fund:519909": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
          },
          "fund:200015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200015.html"
          },
          "fund:001990": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001990.html"
          },
          "fund:001244": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
          },
          "fund:002560": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002560.html"
          },
          "fund:630008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630008.html"
          },
          "fund:000697": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000697.html"
          },
          "fund:001808": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001808.html"
          },
          "fund:370027": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370027.html"
          },
          "fund:952004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_952004.html"
          },
          "fund:004357": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004357.html"
          },
          "fund:004674": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004674.html"
          },
          "fund:519698": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519698.html"
          },
          "fund:002179": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002179.html"
          },
          "fund:163406": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163406.html"
          },
          "fund:006154": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006154.html"
          },
          "fund:002420": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
          },
          "fund:580009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
          },
          "fund:004707": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004707.html"
          },
          "fund:002064": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002064.html"
          },
          "fund:001404": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001404.html"
          },
          "fund:004393": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004393.html"
          },
          "fund:006868": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006868.html"
          },
          "fund:002350": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002350.html"
          },
          "fund:002482": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002482.html"
          },
          "fund:004640": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004640.html"
          },
          "fund:001044": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001044.html"
          },
          "fund:160324": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160324.html"
          },
          "fund:000039": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000039.html"
          },
          "fund:090004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090004.html"
          },
          "fund:001036": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001036.html"
          },
          "fund:000803": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000803.html"
          },
          "fund:673060": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673060.html"
          },
          "fund:003501": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003501.html"
          },
          "fund:050009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050009.html"
          },
          "fund:161219": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161219.html"
          },
          "fund:001581": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001581.html"
          },
          "fund:005794": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005794.html"
          },
          "fund:005457": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005457.html"
          },
          "fund:005760": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005760.html"
          },
          "fund:005967": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005967.html"
          },
          "fund:519727": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519727.html"
          },
          "fund:110002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110002.html"
          },
          "fund:005472": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005472.html"
          },
          "fund:165531": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165531.html"
          },
          "fund:001181": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001181.html"
          },
          "fund:005876": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005876.html"
          },
          "fund:005741": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005741.html"
          },
          "fund:006392": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006392.html"
          },
          "fund:000520": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000520.html"
          },
          "fund:001182": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001182.html"
          },
          "fund:550009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550009.html"
          },
          "fund:005001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005001.html"
          },
          "fund:005251": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005251.html"
          },
          "fund:519995": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519995.html"
          },
          "fund:004666": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004666.html"
          },
          "fund:005668": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
          },
          "fund:005669": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005669.html"
          },
          "fund:320005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320005.html"
          },
          "fund:001577": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001577.html"
          },
          "fund:001702": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001702.html"
          },
          "fund:000823": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000823.html"
          },
          "fund:001186": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
          },
          "fund:001188": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
          },
          "fund:080002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080002.html"
          },
          "fund:005128": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005128.html"
          },
          "fund:001373": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001373.html"
          },
          "fund:240002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240002.html"
          },
          "fund:007340": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007340.html"
          },
          "fund:160133": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160133.html"
          },
          "fund:450001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
          },
          "fund:000601": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
          },
          "fund:000082": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000082.html"
          },
          "fund:002772": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002772.html"
          },
          "fund:001650": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001650.html"
          },
          "fund:001811": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001811.html"
          },
          "fund:000991": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000991.html"
          },
          "fund:005810": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005810.html"
          },
          "fund:007460": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007460.html"
          },
          "fund:000436": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000436.html"
          },
          "fund:001039": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001039.html"
          },
          "fund:001508": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001508.html"
          },
          "fund:501078": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501078.html"
          },
          "fund:169104": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
          },
          "fund:217021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217021.html"
          },
          "fund:519997": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519997.html"
          },
          "fund:160919": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160919.html"
          },
          "fund:004374": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004374.html"
          },
          "fund:006274": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006274.html"
          },
          "fund:007126": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007126.html"
          },
          "fund:162102": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162102.html"
          },
          "fund:001476": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001476.html"
          },
          "fund:006648": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006648.html"
          },
          "fund:005267": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005267.html"
          },
          "fund:003165": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003165.html"
          },
          "fund:000609": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000609.html"
          },
          "fund:163807": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163807.html"
          },
          "fund:161903": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161903.html"
          },
          "fund:001105": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
          },
          "fund:202001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202001.html"
          },
          "fund:000573": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000573.html"
          },
          "fund:360016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
          },
          "fund:005136": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005136.html"
          },
          "fund:001511": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001511.html"
          },
          "fund:001396": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001396.html"
          },
          "fund:002768": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002768.html"
          },
          "fund:000603": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000603.html"
          },
          "fund:003025": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003025.html"
          },
          "fund:481010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481010.html"
          },
          "fund:002121": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002121.html"
          },
          "fund:450009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450009.html"
          },
          "fund:320015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
          },
          "fund:006257": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006257.html"
          },
          "fund:320011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320011.html"
          },
          "fund:000457": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000457.html"
          },
          "fund:161611": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161611.html"
          },
          "fund:002049": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002049.html"
          },
          "fund:002545": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002545.html"
          },
          "fund:004745": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004745.html"
          },
          "fund:519005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519005.html"
          },
          "fund:000408": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
          },
          "fund:200012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
          },
          "fund:590003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590003.html"
          },
          "fund:004148": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004148.html"
          },
          "fund:007349": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007349.html"
          },
          "fund:004075": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004075.html"
          },
          "fund:450002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450002.html"
          },
          "fund:202002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
          },
          "fund:000527": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000527.html"
          },
          "fund:501077": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
          },
          "fund:206009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206009.html"
          },
          "fund:006348": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006348.html"
          },
          "fund:000547": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000547.html"
          },
          "fund:004641": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004641.html"
          },
          "fund:217013": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217013.html"
          },
          "fund:673110": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673110.html"
          },
          "fund:519935": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519935.html"
          },
          "fund:260115": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260115.html"
          },
          "fund:080005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080005.html"
          },
          "fund:006430": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006430.html"
          },
          "fund:005268": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005268.html"
          },
          "fund:320001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320001.html"
          },
          "fund:006921": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006921.html"
          },
          "fund:001473": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001473.html"
          },
          "fund:006122": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006122.html"
          },
          "fund:000925": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000925.html"
          },
          "fund:001227": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001227.html"
          },
          "fund:001060": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
          },
          "fund:002537": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002537.html"
          },
          "fund:000965": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000965.html"
          },
          "fund:519198": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
          },
          "fund:070002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070002.html"
          },
          "fund:519736": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519736.html"
          },
          "fund:005399": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005399.html"
          },
          "fund:519756": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519756.html"
          },
          "fund:005176": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
          },
          "fund:005616": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005616.html"
          },
          "fund:257010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257010.html"
          },
          "fund:501022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501022.html"
          },
          "fund:005682": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005682.html"
          },
          "fund:080001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080001.html"
          },
          "fund:000939": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000939.html"
          },
          "fund:163411": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163411.html"
          },
          "fund:460009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460009.html"
          },
          "fund:519029": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519029.html"
          },
          "fund:160106": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160106.html"
          },
          "fund:006013": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
          },
          "fund:750001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750001.html"
          },
          "fund:000219": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000219.html"
          },
          "fund:001411": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001411.html"
          },
          "fund:100016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100016.html"
          },
          "fund:257030": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257030.html"
          },
          "fund:002181": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002181.html"
          },
          "fund:005955": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005955.html"
          },
          "fund:005777": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005777.html"
          },
          "fund:002801": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002801.html"
          },
          "fund:550002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550002.html"
          },
          "fund:290011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_290011.html"
          },
          "fund:240004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240004.html"
          },
          "fund:000778": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000778.html"
          },
          "fund:161005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161005.html"
          },
          "fund:255010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_255010.html"
          },
          "fund:020023": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020023.html"
          },
          "fund:160605": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160605.html"
          },
          "fund:470098": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470098.html"
          },
          "fund:150968": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_150968.html"
          },
          "fund:001974": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001974.html"
          },
          "fund:001487": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001487.html"
          },
          "fund:000592": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000592.html"
          },
          "fund:000136": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000136.html"
          },
          "fund:160610": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160610.html"
          },
          "fund:570001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_570001.html"
          },
          "fund:005090": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
          },
          "fund:001272": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001272.html"
          },
          "fund:000173": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
          },
          "fund:481017": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
          },
          "fund:450010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450010.html"
          },
          "fund:483003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_483003.html"
          },
          "fund:112002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_112002.html"
          },
          "fund:206012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206012.html"
          },
          "fund:005635": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005635.html"
          },
          "fund:005743": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005743.html"
          },
          "fund:007549": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007549.html"
          },
          "fund:005840": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
          },
          "fund:002846": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002846.html"
          },
          "fund:519033": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519033.html"
          },
          "fund:001345": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001345.html"
          },
          "fund:040035": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040035.html"
          },
          "fund:161606": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161606.html"
          },
          "fund:240017": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
          },
          "fund:001535": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001535.html"
          },
          "fund:006603": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006603.html"
          },
          "fund:110025": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110025.html"
          },
          "fund:003882": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003882.html"
          },
          "fund:001810": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001810.html"
          },
          "fund:519908": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519908.html"
          },
          "fund:001433": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001433.html"
          },
          "fund:003839": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003839.html"
          },
          "fund:002340": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002340.html"
          },
          "fund:160813": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160813.html"
          },
          "fund:001741": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001741.html"
          },
          "fund:001613": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001613.html"
          },
          "fund:550015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550015.html"
          },
          "fund:100060": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100060.html"
          },
          "fund:519672": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519672.html"
          },
          "fund:673010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673010.html"
          },
          "fund:001279": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
          },
          "fund:004355": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004355.html"
          },
          "fund:001053": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001053.html"
          },
          "fund:005826": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005826.html"
          },
          "fund:005421": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005421.html"
          },
          "fund:004986": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004986.html"
          },
          "fund:001878": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001878.html"
          },
          "fund:005225": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005225.html"
          },
          "fund:163402": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163402.html"
          },
          "fund:001714": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001714.html"
          },
          "fund:163412": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163412.html"
          },
          "fund:001541": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001541.html"
          },
          "fund:519035": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519035.html"
          },
          "fund:000541": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000541.html"
          },
          "fund:005730": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005730.html"
          },
          "fund:000967": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000967.html"
          },
          "fund:002001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002001.html"
          },
          "fund:000916": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000916.html"
          },
          "fund:001562": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001562.html"
          },
          "fund:160607": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160607.html"
          },
          "fund:001125": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001125.html"
          },
          "fund:001955": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001955.html"
          },
          "fund:540007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
          },
          "fund:070019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070019.html"
          },
          "fund:160518": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160518.html"
          },
          "fund:000751": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000751.html"
          },
          "fund:519008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519008.html"
          },
          "fund:001692": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001692.html"
          },
          "fund:202212": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202212.html"
          },
          "fund:165313": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165313.html"
          },
          "fund:160105": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160105.html"
          },
          "fund:151001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_151001.html"
          },
          "fund:450004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450004.html"
          },
          "fund:002124": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002124.html"
          },
          "fund:001158": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001158.html"
          },
          "fund:000928": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000928.html"
          },
          "fund:519019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519019.html"
          },
          "fund:580008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580008.html"
          },
          "fund:002251": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002251.html"
          },
          "fund:000877": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000877.html"
          },
          "fund:006132": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006132.html"
          },
          "fund:001342": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001342.html"
          },
          "fund:162006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162006.html"
          },
          "fund:377010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
          },
          "fund:519020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519020.html"
          },
          "fund:002288": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002288.html"
          },
          "fund:001382": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001382.html"
          },
          "fund:002669": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002669.html"
          },
          "fund:002851": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002851.html"
          },
          "fund:210004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210004.html"
          },
          "fund:006002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006002.html"
          },
          "fund:001765": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001765.html"
          },
          "fund:519979": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519979.html"
          },
          "fund:540006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540006.html"
          },
          "fund:166009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166009.html"
          },
          "fund:002137": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002137.html"
          },
          "fund:270002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270002.html"
          },
          "fund:001651": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001651.html"
          },
          "fund:001723": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001723.html"
          },
          "fund:002021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002021.html"
          },
          "fund:005732": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005732.html"
          },
          "fund:005939": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005939.html"
          },
          "fund:040008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040008.html"
          },
          "fund:519017": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519017.html"
          },
          "fund:240005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240005.html"
          },
          "fund:169105": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169105.html"
          },
          "fund:001224": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001224.html"
          },
          "fund:519013": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519013.html"
          },
          "fund:005109": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005109.html"
          },
          "fund:001475": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001475.html"
          },
          "fund:000714": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000714.html"
          },
          "fund:001256": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001256.html"
          },
          "fund:001534": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001534.html"
          },
          "fund:005904": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005904.html"
          },
          "fund:217020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217020.html"
          },
          "fund:070003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070003.html"
          },
          "fund:530006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530006.html"
          },
          "fund:001366": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001366.html"
          },
          "fund:006429": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006429.html"
          },
          "fund:001656": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001656.html"
          },
          "fund:090016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090016.html"
          },
          "fund:002210": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002210.html"
          },
          "fund:000689": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000689.html"
          },
          "fund:070032": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070032.html"
          },
          "fund:162214": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162214.html"
          },
          "fund:007119": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007119.html"
          },
          "fund:180012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
          },
          "fund:519120": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519120.html"
          },
          "fund:000021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
          },
          "fund:180001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180001.html"
          },
          "fund:040015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040015.html"
          },
          "fund:001749": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001749.html"
          },
          "fund:001496": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001496.html"
          },
          "fund:003593": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003593.html"
          },
          "fund:000362": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000362.html"
          },
          "fund:519069": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519069.html"
          },
          "fund:003291": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003291.html"
          },
          "fund:000595": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000595.html"
          },
          "fund:002808": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002808.html"
          },
          "fund:001028": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001028.html"
          },
          "fund:519918": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519918.html"
          },
          "fund:400003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400003.html"
          },
          "fund:001740": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001740.html"
          },
          "fund:005630": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
          },
          "fund:050004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050004.html"
          },
          "fund:001717": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001717.html"
          },
          "fund:001156": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
          },
          "fund:160627": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160627.html"
          },
          "fund:000634": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000634.html"
          },
          "fund:006527": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006527.html"
          },
          "fund:040001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040001.html"
          },
          "fund:000977": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000977.html"
          },
          "fund:005009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005009.html"
          },
          "fund:001173": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001173.html"
          },
          "fund:000531": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000531.html"
          },
          "fund:260103": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260103.html"
          },
          "fund:360011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
          },
          "fund:180010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180010.html"
          },
          "fund:121002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121002.html"
          },
          "fund:002358": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002358.html"
          },
          "fund:004476": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004476.html"
          },
          "fund:003516": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003516.html"
          },
          "fund:001576": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001576.html"
          },
          "fund:202011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
          },
          "fund:000409": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000409.html"
          },
          "fund:000270": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000270.html"
          },
          "fund:519066": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519066.html"
          },
          "fund:487021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
          },
          "fund:166019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166019.html"
          },
          "fund:001712": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001712.html"
          },
          "fund:040011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040011.html"
          },
          "fund:007470": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007470.html"
          },
          "fund:519011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519011.html"
          },
          "fund:690005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690005.html"
          },
          "fund:000061": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
          },
          "fund:160127": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160127.html"
          },
          "fund:003378": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003378.html"
          },
          "fund:001915": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001915.html"
          },
          "fund:121003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121003.html"
          },
          "fund:420001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420001.html"
          },
          "fund:206001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206001.html"
          },
          "fund:050001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050001.html"
          },
          "fund:519097": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519097.html"
          },
          "fund:630011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630011.html"
          },
          "fund:006266": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006266.html"
          },
          "fund:005596": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005596.html"
          },
          "fund:240020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240020.html"
          },
          "fund:001704": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001704.html"
          },
          "fund:206002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206002.html"
          },
          "fund:000199": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000199.html"
          },
          "fund:001705": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001705.html"
          },
          "fund:410007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410007.html"
          },
          "fund:690001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
          },
          "fund:001637": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001637.html"
          },
          "fund:660003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660003.html"
          },
          "fund:004905": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
          },
          "fund:000993": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
          },
          "fund:373020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_373020.html"
          },
          "fund:519668": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519668.html"
          },
          "fund:005742": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005742.html"
          },
          "fund:090003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090003.html"
          },
          "fund:530003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
          },
          "fund:370024": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370024.html"
          },
          "fund:519929": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519929.html"
          },
          "fund:000824": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
          },
          "fund:006608": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006608.html"
          },
          "fund:530012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530012.html"
          },
          "fund:000727": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
          },
          "fund:006259": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006259.html"
          },
          "fund:002272": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002272.html"
          },
          "fund:090001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090001.html"
          },
          "fund:070018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070018.html"
          },
          "fund:090009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090009.html"
          },
          "fund:005805": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005805.html"
          },
          "fund:005634": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005634.html"
          },
          "fund:000431": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000431.html"
          },
          "fund:000584": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000584.html"
          },
          "fund:270021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270021.html"
          },
          "fund:001313": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001313.html"
          },
          "fund:169101": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
          },
          "fund:100020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100020.html"
          },
          "fund:000960": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000960.html"
          },
          "fund:001815": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001815.html"
          },
          "fund:020015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020015.html"
          },
          "fund:519015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519015.html"
          },
          "fund:002031": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002031.html"
          },
          "fund:660004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660004.html"
          },
          "fund:001163": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
          },
          "fund:320016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320016.html"
          },
          "fund:006299": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006299.html"
          },
          "fund:005041": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
          },
          "fund:121008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121008.html"
          },
          "fund:001112": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001112.html"
          },
          "fund:000029": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000029.html"
          },
          "fund:162208": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162208.html"
          },
          "fund:519975": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
          },
          "fund:000471": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000471.html"
          },
          "fund:005738": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005738.html"
          },
          "fund:217010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217010.html"
          },
          "fund:000612": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
          },
          "fund:690007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690007.html"
          },
          "fund:003032": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003032.html"
          },
          "fund:004394": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
          },
          "fund:519772": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519772.html"
          },
          "fund:004119": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
          },
          "fund:168601": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_168601.html"
          },
          "fund:005739": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005739.html"
          },
          "fund:501051": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501051.html"
          },
          "fund:360006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360006.html"
          },
          "fund:003834": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003834.html"
          },
          "fund:001605": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001605.html"
          },
          "fund:288002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
          },
          "fund:450003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450003.html"
          },
          "fund:001933": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001933.html"
          },
          "fund:006796": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006796.html"
          },
          "fund:005311": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005311.html"
          },
          "fund:217001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217001.html"
          },
          "fund:213008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213008.html"
          },
          "fund:001822": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001822.html"
          },
          "fund:163417": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163417.html"
          },
          "fund:005075": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005075.html"
          },
          "fund:000729": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000729.html"
          },
          "fund:001236": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001236.html"
          },
          "fund:000831": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000831.html"
          },
          "fund:001471": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001471.html"
          },
          "fund:020005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020005.html"
          },
          "fund:001980": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001980.html"
          },
          "fund:006250": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006250.html"
          },
          "fund:000083": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000083.html"
          },
          "fund:590006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590006.html"
          },
          "fund:002345": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002345.html"
          },
          "fund:000336": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000336.html"
          },
          "fund:040016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040016.html"
          },
          "fund:169102": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169102.html"
          },
          "fund:162607": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162607.html"
          },
          "fund:070010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070010.html"
          },
          "fund:006243": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006243.html"
          },
          "fund:001222": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001222.html"
          },
          "fund:501083": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501083.html"
          },
          "fund:000127": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000127.html"
          },
          "fund:240008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240008.html"
          },
          "fund:630016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
          },
          "fund:270006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270006.html"
          },
          "fund:160918": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160918.html"
          },
          "fund:001215": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
          },
          "fund:420003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420003.html"
          },
          "fund:000294": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000294.html"
          },
          "fund:000001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000001.html"
          },
          "fund:005244": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005244.html"
          },
          "fund:320007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320007.html"
          },
          "fund:163810": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163810.html"
          },
          "fund:007137": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007137.html"
          },
          "fund:270007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270007.html"
          },
          "fund:001126": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001126.html"
          },
          "fund:000532": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000532.html"
          },
          "fund:000279": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000279.html"
          },
          "fund:690011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690011.html"
          },
          "fund:320012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320012.html"
          },
          "fund:660005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
          },
          "fund:001445": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001445.html"
          },
          "fund:090015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090015.html"
          },
          "fund:001703": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001703.html"
          },
          "fund:501054": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501054.html"
          },
          "fund:007345": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007345.html"
          },
          "fund:378010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
          },
          "fund:410001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
          },
          "fund:005711": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005711.html"
          },
          "fund:005262": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005262.html"
          },
          "fund:000535": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000535.html"
          },
          "fund:001858": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001858.html"
          },
          "fund:006881": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006881.html"
          },
          "fund:004698": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004698.html"
          },
          "fund:233011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233011.html"
          },
          "fund:000866": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000866.html"
          },
          "fund:360012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360012.html"
          },
          "fund:400001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400001.html"
          },
          "fund:001558": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001558.html"
          },
          "fund:000594": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000594.html"
          },
          "fund:000124": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000124.html"
          },
          "fund:000963": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000963.html"
          },
          "fund:000524": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000524.html"
          },
          "fund:160505": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160505.html"
          },
          "fund:240001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240001.html"
          },
          "fund:006336": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006336.html"
          },
          "fund:001500": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001500.html"
          },
          "fund:660001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660001.html"
          },
          "fund:006128": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006128.html"
          },
          "fund:006371": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006371.html"
          },
          "fund:166011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166011.html"
          },
          "fund:163803": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163803.html"
          },
          "fund:519679": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519679.html"
          },
          "fund:161729": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161729.html"
          },
          "fund:470008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470008.html"
          },
          "fund:121005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121005.html"
          },
          "fund:519670": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519670.html"
          },
          "fund:150103": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_150103.html"
          },
          "fund:630010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630010.html"
          },
          "fund:180018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180018.html"
          },
          "fund:003069": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003069.html"
          },
          "fund:005911": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005911.html"
          },
          "fund:519150": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519150.html"
          },
          "fund:001875": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001875.html"
          },
          "fund:002190": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002190.html"
          },
          "fund:000849": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
          },
          "fund:519018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
          },
          "fund:020010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020010.html"
          },
          "fund:001616": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001616.html"
          },
          "fund:002620": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002620.html"
          },
          "fund:160512": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160512.html"
          },
          "fund:001171": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001171.html"
          },
          "fund:160624": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160624.html"
          },
          "fund:001009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001009.html"
          },
          "fund:005544": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005544.html"
          },
          "fund:004812": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004812.html"
          },
          "fund:260108": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260108.html"
          },
          "fund:005680": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
          },
          "fund:519714": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519714.html"
          },
          "fund:660012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660012.html"
          },
          "fund:002011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002011.html"
          },
          "fund:001043": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001043.html"
          },
          "fund:001490": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001490.html"
          },
          "fund:360001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360001.html"
          },
          "fund:460005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
          },
          "fund:070022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070022.html"
          },
          "fund:110022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110022.html"
          },
          "fund:004263": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004263.html"
          },
          "fund:001852": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001852.html"
          },
          "fund:001790": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001790.html"
          },
          "fund:320006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320006.html"
          },
          "fund:006218": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006218.html"
          },
          "fund:200001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
          },
          "fund:163302": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163302.html"
          },
          "fund:519025": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519025.html"
          },
          "fund:320022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320022.html"
          },
          "fund:240009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240009.html"
          },
          "fund:007139": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007139.html"
          },
          "fund:002168": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002168.html"
          },
          "fund:163110": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163110.html"
          },
          "fund:070006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070006.html"
          },
          "fund:519692": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519692.html"
          },
          "fund:229002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_229002.html"
          },
          "fund:000566": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000566.html"
          },
          "fund:070001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070001.html"
          },
          "fund:002562": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002562.html"
          },
          "fund:005968": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005968.html"
          },
          "fund:100029": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100029.html"
          },
          "fund:040005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040005.html"
          },
          "fund:519655": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519655.html"
          },
          "fund:200007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200007.html"
          },
          "fund:398011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398011.html"
          },
          "fund:005927": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005927.html"
          },
          "fund:002300": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002300.html"
          },
          "fund:000711": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
          },
          "fund:005303": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005303.html"
          },
          "fund:630015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630015.html"
          },
          "fund:003745": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003745.html"
          },
          "fund:519068": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519068.html"
          },
          "fund:020003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020003.html"
          },
          "fund:398001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398001.html"
          },
          "fund:519690": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519690.html"
          },
          "fund:000924": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
          },
          "fund:470021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470021.html"
          },
          "fund:000452": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000452.html"
          },
          "fund:000220": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000220.html"
          },
          "fund:210003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210003.html"
          },
          "fund:001298": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001298.html"
          },
          "fund:233007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233007.html"
          },
          "fund:001417": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001417.html"
          },
          "fund:530011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530011.html"
          },
          "fund:530001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530001.html"
          },
          "fund:001542": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001542.html"
          },
          "fund:000339": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000339.html"
          },
          "fund:005402": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005402.html"
          },
          "fund:340008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340008.html"
          },
          "fund:003984": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003984.html"
          },
          "fund:000523": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000523.html"
          },
          "fund:007484": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007484.html"
          },
          "fund:163801": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163801.html"
          },
          "fund:379010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
          },
          "fund:340007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340007.html"
          },
          "fund:519001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519001.html"
          },
          "fund:006769": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006769.html"
          },
          "fund:213001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
          },
          "fund:270005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270005.html"
          },
          "fund:001951": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001951.html"
          },
          "fund:080012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080012.html"
          },
          "fund:310308": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310308.html"
          },
          "fund:270023": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270023.html"
          },
          "fund:007280": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007280.html"
          },
          "fund:007937": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007937.html"
          },
          "fund:165520": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165520.html"
          },
          "fund:340006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340006.html"
          },
          "fund:540012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540012.html"
          },
          "fund:161715": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161715.html"
          },
          "fund:160221": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160221.html"
          },
          "fund:007817": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007817.html"
          },
          "fund:007431": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007431.html"
          },
          "fund:006748": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006748.html"
          },
          "fund:003359": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003359.html"
          },
          "fund:006729": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006729.html"
          },
          "fund:007300": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007300.html"
          },
          "fund:501060": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501060.html"
          },
          "fund:004788": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004788.html"
          },
          "fund:501059": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501059.html"
          },
          "fund:519677": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
          },
          "fund:160517": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160517.html"
          },
          "fund:001759": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001759.html"
          },
          "fund:000368": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000368.html"
          },
          "fund:161631": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161631.html"
          },
          "fund:006034": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006034.html"
          },
          "fund:165312": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165312.html"
          },
          "fund:161217": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161217.html"
          },
          "fund:006165": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006165.html"
          },
          "fund:501025": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501025.html"
          },
          "fund:007466": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007466.html"
          },
          "fund:006809": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006809.html"
          },
          "fund:001617": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001617.html"
          },
          "fund:161724": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161724.html"
          },
          "fund:007593": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007593.html"
          },
          "fund:161037": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161037.html"
          },
          "fund:007751": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007751.html"
          },
          "fund:160620": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160620.html"
          },
          "fund:007873": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007873.html"
          },
          "fund:163116": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163116.html"
          },
          "fund:160626": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160626.html"
          },
          "fund:000835": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000835.html"
          },
          "fund:090010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090010.html"
          },
          "fund:110003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110003.html"
          },
          "fund:217019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217019.html"
          },
          "fund:320010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320010.html"
          },
          "fund:519671": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519671.html"
          },
          "fund:006909": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006909.html"
          },
          "fund:007664": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007664.html"
          },
          "fund:240016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240016.html"
          },
          "fund:160137": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160137.html"
          },
          "fund:000172": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000172.html"
          },
          "fund:001397": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001397.html"
          },
          "fund:007474": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007474.html"
          },
          "fund:002900": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002900.html"
          },
          "fund:160222": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160222.html"
          },
          "fund:001426": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001426.html"
          },
          "fund:160806": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160806.html"
          },
          "fund:110021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110021.html"
          },
          "fund:006341": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006341.html"
          },
          "fund:007737": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007737.html"
          },
          "fund:161725": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161725.html"
          },
          "fund:161607": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161607.html"
          },
          "fund:501057": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501057.html"
          },
          "fund:217016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217016.html"
          },
          "fund:180003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180003.html"
          },
          "fund:161604": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161604.html"
          },
          "fund:040002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040002.html"
          },
          "fund:515880": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515880.html"
          },
          "fund:515050": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515050.html"
          },
          "fund:512190": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512190.html"
          },
          "fund:512890": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512890.html"
          },
          "fund:512480": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512480.html"
          },
          "fund:515000": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515000.html"
          },
          "fund:513880": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513880.html"
          },
          "fund:512760": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512760.html"
          },
          "fund:512220": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512220.html"
          },
          "fund:513800": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513800.html"
          },
          "fund:512040": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512040.html"
          },
          "fund:159968": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159968.html"
          },
          "fund:512770": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
          },
          "fund:159909": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159909.html"
          },
          "fund:159967": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159967.html"
          },
          "fund:512090": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512090.html"
          },
          "fund:510180": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
          },
          "fund:159901": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159901.html"
          },
          "fund:159973": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159973.html"
          },
          "fund:512600": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512600.html"
          },
          "fund:510630": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510630.html"
          },
          "fund:159915": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159915.html"
          },
          "fund:000047": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
          },
          "fund:110017": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110017.html"
          },
          "fund:000143": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000143.html"
          },
          "fund:630007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630007.html"
          },
          "fund:005273": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005273.html"
          },
          "fund:005717": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005717.html"
          },
          "fund:720003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720003.html"
          },
          "fund:003092": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003092.html"
          },
          "fund:001257": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001257.html"
          },
          "fund:630009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630009.html"
          },
          "fund:001751": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001751.html"
          },
          "fund:002405": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002405.html"
          },
          "fund:004427": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004427.html"
          },
          "fund:360013": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360013.html"
          },
          "fund:000385": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000385.html"
          },
          "fund:003133": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
          },
          "fund:161115": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161115.html"
          },
          "fund:162210": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162210.html"
          },
          "fund:005121": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
          },
          "fund:519162": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519162.html"
          },
          "fund:000171": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000171.html"
          },
          "fund:000973": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000973.html"
          },
          "fund:217008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217008.html"
          },
          "fund:110027": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110027.html"
          },
          "fund:005908": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005908.html"
          },
          "fund:206018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206018.html"
          },
          "fund:100018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100018.html"
          },
          "fund:002969": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002969.html"
          },
          "fund:003401": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003401.html"
          },
          "fund:610008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_610008.html"
          },
          "fund:002459": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002459.html"
          },
          "fund:003504": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003504.html"
          },
          "fund:217024": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217024.html"
          },
          "fund:202105": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202105.html"
          },
          "fund:110008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110008.html"
          },
          "fund:002351": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002351.html"
          },
          "fund:005301": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005301.html"
          },
          "fund:110035": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110035.html"
          },
          "fund:121012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121012.html"
          },
          "fund:000118": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000118.html"
          },
          "fund:161908": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161908.html"
          },
          "fund:519669": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519669.html"
          },
          "fund:000668": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000668.html"
          },
          "fund:202107": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202107.html"
          },
          "fund:217022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217022.html"
          },
          "fund:000130": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000130.html"
          },
          "fund:360008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360008.html"
          },
          "fund:000014": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
          },
          "fund:000184": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000184.html"
          },
          "fund:320021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320021.html"
          },
          "fund:470058": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470058.html"
          },
          "fund:160513": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160513.html"
          },
          "fund:100035": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100035.html"
          },
          "fund:240003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240003.html"
          },
          "fund:380009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_380009.html"
          },
          "fund:050023": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050023.html"
          },
          "fund:240018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240018.html"
          },
          "fund:000406": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000406.html"
          },
          "fund:040012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040012.html"
          },
          "fund:320004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320004.html"
          },
          "fund:000122": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
          },
          "fund:165517": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165517.html"
          },
          "fund:240012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240012.html"
          },
          "fund:161010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161010.html"
          },
          "fund:128112": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_128112.html"
          },
          "fund:420102": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420102.html"
          },
          "fund:040022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040022.html"
          },
          "fund:050011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050011.html"
          },
          "fund:485111": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485111.html"
          },
          "fund:470018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470018.html"
          },
          "fund:163005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163005.html"
          },
          "fund:100058": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100058.html"
          },
          "fund:590009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590009.html"
          },
          "fund:161019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161019.html"
          },
          "fund:519680": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519680.html"
          },
          "fund:217023": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217023.html"
          },
          "fund:050111": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050111.html"
          },
          "fund:100037": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100037.html"
          },
          "fund:485107": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
          },
          "fund:000189": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000189.html"
          },
          "fund:164703": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
          },
          "fund:000254": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000254.html"
          },
          "fund:165509": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165509.html"
          },
          "fund:163819": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163819.html"
          },
          "fund:001862": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001862.html"
          },
          "fund:340009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340009.html"
          },
          "fund:530017": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530017.html"
          },
          "fund:530020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530020.html"
          },
          "fund:164208": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164208.html"
          },
          "fund:121009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121009.html"
          },
          "fund:160618": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160618.html"
          },
          "fund:700005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700005.html"
          },
          "fund:090002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090002.html"
          },
          "fund:217011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217011.html"
          },
          "fund:217018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217018.html"
          },
          "fund:164210": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164210.html"
          },
          "fund:161015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161015.html"
          },
          "fund:750002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750002.html"
          },
          "fund:001001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001001.html"
          },
          "fund:000107": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000107.html"
          },
          "fund:070005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070005.html"
          },
          "fund:163811": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163811.html"
          },
          "fund:530008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530008.html"
          },
          "fund:092002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_092002.html"
          },
          "fund:040009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040009.html"
          },
          "fund:001003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001003.html"
          },
          "fund:161626": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161626.html"
          },
          "fund:519030": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519030.html"
          },
          "fund:233005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233005.html"
          },
          "fund:180015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180015.html"
          },
          "fund:400027": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400027.html"
          },
          "fund:485105": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
          },
          "fund:070015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070015.html"
          },
          "fund:002738": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002738.html"
          },
          "fund:288102": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288102.html"
          },
          "fund:450005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450005.html"
          },
          "fund:690002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690002.html"
          },
          "fund:675011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_675011.html"
          },
          "fund:162105": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162105.html"
          },
          "fund:519726": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519726.html"
          },
          "fund:166010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166010.html"
          },
          "fund:163003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163003.html"
          },
          "fund:100051": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100051.html"
          },
          "fund:161505": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161505.html"
          },
          "fund:513310": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
          },
          "fund:018993": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018993.html"
          },
          "fund:017102": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017102.html"
          },
          "fund:561980": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561980.html"
          },
          "fund:159516": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159516.html"
          },
          "fund:018000": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018000.html"
          },
          "fund:018876": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018876.html"
          },
          "fund:159695": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159695.html"
          },
          "fund:018504": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
          },
          "fund:159511": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159511.html"
          },
          "fund:011891": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011891.html"
          },
          "fund:017828": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017828.html"
          },
          "fund:017490": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
          },
          "fund:014727": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014727.html"
          },
          "fund:017488": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017488.html"
          },
          "fund:588200": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588200.html"
          },
          "fund:017746": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017746.html"
          },
          "fund:015368": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015368.html"
          },
          "fund:019071": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
          },
          "fund:588290": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588290.html"
          },
          "fund:019228": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019228.html"
          },
          "fund:010115": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010115.html"
          },
          "fund:018287": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018287.html"
          },
          "fund:016500": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016500.html"
          },
          "fund:009049": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
          },
          "fund:588110": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588110.html"
          },
          "fund:017559": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017559.html"
          },
          "fund:016558": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
          },
          "fund:563010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563010.html"
          },
          "fund:017469": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017469.html"
          },
          "fund:018442": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
          },
          "fund:588020": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588020.html"
          },
          "fund:014854": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014854.html"
          },
          "fund:017794": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017794.html"
          },
          "fund:009707": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009707.html"
          },
          "fund:014915": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014915.html"
          },
          "fund:013840": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013840.html"
          },
          "fund:018411": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018411.html"
          },
          "fund:562660": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562660.html"
          },
          "fund:017639": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017639.html"
          },
          "fund:017801": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017801.html"
          },
          "fund:159665": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159665.html"
          },
          "fund:014736": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014736.html"
          },
          "fund:008326": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008326.html"
          },
          "fund:018177": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018177.html"
          },
          "fund:016485": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016485.html"
          },
          "fund:159519": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159519.html"
          },
          "fund:018300": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018300.html"
          },
          "fund:013107": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013107.html"
          },
          "fund:017573": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
          },
          "fund:018611": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018611.html"
          },
          "fund:018868": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018868.html"
          },
          "fund:008988": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008988.html"
          },
          "fund:015967": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015967.html"
          },
          "fund:014611": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014611.html"
          },
          "fund:588460": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588460.html"
          },
          "fund:014341": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014341.html"
          },
          "fund:017075": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
          },
          "fund:017644": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017644.html"
          },
          "fund:016237": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016237.html"
          },
          "fund:159667": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159667.html"
          },
          "fund:588260": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
          },
          "fund:011369": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011369.html"
          },
          "fund:008657": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008657.html"
          },
          "fund:017086": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017086.html"
          },
          "fund:013721": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013721.html"
          },
          "fund:016370": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016370.html"
          },
          "fund:017960": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017960.html"
          },
          "fund:016372": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016372.html"
          },
          "fund:588030": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588030.html"
          },
          "fund:588220": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588220.html"
          },
          "fund:017744": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017744.html"
          },
          "fund:159690": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159690.html"
          },
          "fund:159663": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159663.html"
          },
          "fund:016729": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016729.html"
          },
          "fund:009931": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009931.html"
          },
          "fund:017737": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017737.html"
          },
          "fund:008009": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008009.html"
          },
          "fund:588190": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588190.html"
          },
          "fund:009189": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009189.html"
          },
          "fund:018294": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018294.html"
          },
          "fund:013369": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013369.html"
          },
          "fund:159811": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159811.html"
          },
          "fund:017192": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017192.html"
          },
          "fund:010761": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010761.html"
          },
          "fund:588120": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588120.html"
          },
          "fund:164212": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164212.html"
          },
          "fund:018167": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
          },
          "fund:588100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588100.html"
          },
          "fund:007872": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007872.html"
          },
          "fund:007305": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
          },
          "fund:015096": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015096.html"
          },
          "fund:018325": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018325.html"
          },
          "fund:016157": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016157.html"
          },
          "fund:018194": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
          },
          "fund:018124": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
          },
          "fund:010391": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010391.html"
          },
          "fund:159532": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159532.html"
          },
          "fund:008980": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
          },
          "fund:017723": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017723.html"
          },
          "fund:011144": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011144.html"
          },
          "fund:018122": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018122.html"
          },
          "fund:009891": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009891.html"
          },
          "fund:016507": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016507.html"
          },
          "fund:009062": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009062.html"
          },
          "fund:014807": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014807.html"
          },
          "fund:501099": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
          },
          "fund:014191": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014191.html"
          },
          "fund:008528": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008528.html"
          },
          "fund:013238": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013238.html"
          },
          "fund:009644": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009644.html"
          },
          "fund:014023": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014023.html"
          },
          "fund:009008": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009008.html"
          },
          "fund:506009": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_506009.html"
          },
          "fund:510300": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510300.html"
          },
          "fund:000961": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000961.html"
          },
          "fund:510050": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510050.html"
          },
          "fund:510500": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
          },
          "fund:512100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512100.html"
          },
          "fund:563300": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563300.html"
          },
          "fund:159338": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159338.html"
          },
          "fund:512010": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
          },
          "fund:512170": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
          },
          "fund:159992": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159992.html"
          },
          "fund:512290": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512290.html"
          },
          "fund:512800": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
          },
          "fund:512000": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512000.html"
          },
          "fund:512200": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512200.html"
          },
          "fund:159928": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159928.html"
          },
          "fund:159996": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159996.html"
          },
          "fund:515170": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515170.html"
          },
          "fund:512690": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512690.html"
          },
          "fund:159995": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159995.html"
          },
          "fund:159998": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159998.html"
          },
          "fund:515230": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515230.html"
          },
          "fund:516510": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516510.html"
          },
          "fund:515070": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515070.html"
          },
          "fund:159869": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159869.html"
          },
          "fund:512660": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512660.html"
          },
          "fund:516800": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516800.html"
          },
          "fund:516110": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516110.html"
          },
          "fund:515400": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515400.html"
          },
          "fund:515790": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515790.html"
          },
          "fund:515700": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515700.html"
          },
          "fund:159755": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159755.html"
          },
          "fund:516160": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516160.html"
          },
          "fund:516150": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516150.html"
          },
          "fund:512400": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512400.html"
          },
          "fund:515210": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515210.html"
          },
          "fund:516220": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516220.html"
          },
          "fund:515220": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515220.html"
          },
          "fund:561360": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561360.html"
          },
          "fund:159666": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159666.html"
          },
          "fund:516970": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516970.html"
          },
          "fund:561170": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561170.html"
          },
          "fund:562510": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562510.html"
          },
          "fund:516550": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516550.html"
          },
          "fund:512450": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
          },
          "fund:159787": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159787.html"
          },
          "fund:515150": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
          },
          "fund:512580": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512580.html"
          },
          "fund:516070": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516070.html"
          },
          "fund:515250": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515250.html"
          },
          "fund:159611": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159611.html"
          },
          "fund:518880": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_518880.html"
          },
          "fund:159937": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159937.html"
          },
          "fund:159985": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159985.html"
          },
          "fund:511010": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_511010.html"
          },
          "fund:562360": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562360.html"
          },
          "fund:159593": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159593.html"
          },
          "fund:512070": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
          },
          "fund:000071": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000071.html"
          },
          "fund:000179": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000179.html"
          },
          "fund:000369": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000369.html"
          },
          "fund:000614": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000614.html"
          },
          "fund:001092": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001092.html"
          },
          "fund:004243": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004243.html"
          },
          "fund:005613": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
          },
          "fund:005675": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005675.html"
          },
          "fund:005676": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005676.html"
          },
          "fund:006075": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006075.html"
          },
          "fund:006263": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006263.html"
          },
          "fund:006327": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006327.html"
          },
          "fund:006328": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006328.html"
          },
          "fund:006381": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006381.html"
          },
          "fund:006479": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006479.html"
          },
          "fund:007844": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007844.html"
          },
          "fund:008401": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008401.html"
          },
          "fund:008706": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008706.html"
          },
          "fund:008971": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008971.html"
          },
          "fund:009225": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009225.html"
          },
          "fund:009226": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009226.html"
          },
          "fund:009975": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009975.html"
          },
          "fund:010789": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010789.html"
          },
          "fund:012348": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012348.html"
          },
          "fund:012349": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012349.html"
          },
          "fund:012570": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012570.html"
          },
          "fund:012571": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012571.html"
          },
          "fund:012752": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012752.html"
          },
          "fund:012804": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012804.html"
          },
          "fund:012805": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012805.html"
          },
          "fund:012860": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012860.html"
          },
          "fund:012864": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012864.html"
          },
          "fund:012866": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012866.html"
          },
          "fund:012868": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012868.html"
          },
          "fund:012870": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012870.html"
          },
          "fund:012979": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012979.html"
          },
          "fund:012980": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012980.html"
          },
          "fund:013127": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013127.html"
          },
          "fund:013128": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013128.html"
          },
          "fund:013171": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013171.html"
          },
          "fund:013172": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013172.html"
          },
          "fund:013308": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013308.html"
          },
          "fund:013309": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013309.html"
          },
          "fund:013402": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013402.html"
          },
          "fund:013403": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013403.html"
          },
          "fund:013945": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013945.html"
          },
          "fund:014424": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014424.html"
          },
          "fund:014425": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014425.html"
          },
          "fund:014438": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014438.html"
          },
          "fund:014439": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014439.html"
          },
          "fund:014978": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014978.html"
          },
          "fund:014982": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014982.html"
          },
          "fund:015016": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015016.html"
          },
          "fund:015282": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015282.html"
          },
          "fund:015283": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015283.html"
          },
          "fund:015300": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015300.html"
          },
          "fund:015310": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015310.html"
          },
          "fund:015311": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
          },
          "fund:015546": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015546.html"
          },
          "fund:016057": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016057.html"
          },
          "fund:016278": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016278.html"
          },
          "fund:016280": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016280.html"
          },
          "fund:016453": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016453.html"
          },
          "fund:016470": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016470.html"
          },
          "fund:016533": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016533.html"
          },
          "fund:016970": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016970.html"
          },
          "fund:016971": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016971.html"
          },
          "fund:017028": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017028.html"
          },
          "fund:017030": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017030.html"
          },
          "fund:017093": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017093.html"
          },
          "fund:017895": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017895.html"
          },
          "fund:018044": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018044.html"
          },
          "fund:018065": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018065.html"
          },
          "fund:018078": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018078.html"
          },
          "fund:018079": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018079.html"
          },
          "fund:018200": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018200.html"
          },
          "fund:018201": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018201.html"
          },
          "fund:018432": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018432.html"
          },
          "fund:018433": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018433.html"
          },
          "fund:018475": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018475.html"
          },
          "fund:018476": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018476.html"
          },
          "fund:018523": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018523.html"
          },
          "fund:018524": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018524.html"
          },
          "fund:018577": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018577.html"
          },
          "fund:018578": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
          },
          "fund:018738": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018738.html"
          },
          "fund:018851": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018851.html"
          },
          "fund:018853": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
          },
          "fund:018967": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018967.html"
          },
          "fund:019102": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019102.html"
          },
          "fund:019103": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019103.html"
          },
          "fund:019118": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019118.html"
          },
          "fund:019173": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
          },
          "fund:019305": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019305.html"
          },
          "fund:019442": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
          },
          "fund:019454": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019454.html"
          },
          "fund:019455": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019455.html"
          },
          "fund:019495": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
          },
          "fund:019525": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019525.html"
          },
          "fund:019548": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019548.html"
          },
          "fund:019670": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019670.html"
          },
          "fund:019671": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
          },
          "fund:019736": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019736.html"
          },
          "fund:019737": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019737.html"
          },
          "fund:019936": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019936.html"
          },
          "fund:019937": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019937.html"
          },
          "fund:020515": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020515.html"
          },
          "fund:020516": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020516.html"
          },
          "fund:020621": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020621.html"
          },
          "fund:020622": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020622.html"
          },
          "fund:020634": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
          },
          "fund:020635": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
          },
          "fund:020712": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020712.html"
          },
          "fund:020713": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020713.html"
          },
          "fund:020743": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020743.html"
          },
          "fund:020744": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020744.html"
          },
          "fund:020988": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020988.html"
          },
          "fund:020989": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020989.html"
          },
          "fund:021000": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021000.html"
          },
          "fund:021044": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021044.html"
          },
          "fund:021045": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021045.html"
          },
          "fund:021053": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
          },
          "fund:021189": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021189.html"
          },
          "fund:021190": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021190.html"
          },
          "fund:021539": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021539.html"
          },
          "fund:021540": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021540.html"
          },
          "fund:021583": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021583.html"
          },
          "fund:021584": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021584.html"
          },
          "fund:021633": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021633.html"
          },
          "fund:021634": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021634.html"
          },
          "fund:021658": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021658.html"
          },
          "fund:021659": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021659.html"
          },
          "fund:021773": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021773.html"
          },
          "fund:021778": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021778.html"
          },
          "fund:021838": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021838.html"
          },
          "fund:022005": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022005.html"
          },
          "fund:022121": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022121.html"
          },
          "fund:022122": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022122.html"
          },
          "fund:022325": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022325.html"
          },
          "fund:022326": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
          },
          "fund:022525": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022525.html"
          },
          "fund:022647": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022647.html"
          },
          "fund:022664": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022664.html"
          },
          "fund:022680": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022680.html"
          },
          "fund:022681": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022681.html"
          },
          "fund:023034": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023034.html"
          },
          "fund:023035": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023035.html"
          },
          "fund:023073": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023073.html"
          },
          "fund:023074": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023074.html"
          },
          "fund:023242": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023242.html"
          },
          "fund:023243": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023243.html"
          },
          "fund:023373": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023373.html"
          },
          "fund:023422": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023422.html"
          },
          "fund:023763": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023763.html"
          },
          "fund:023764": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023764.html"
          },
          "fund:024055": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024055.html"
          },
          "fund:024056": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024056.html"
          },
          "fund:024148": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024148.html"
          },
          "fund:024149": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024149.html"
          },
          "fund:024166": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024166.html"
          },
          "fund:024167": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024167.html"
          },
          "fund:024237": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024237.html"
          },
          "fund:024393": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024393.html"
          },
          "fund:024394": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024394.html"
          },
          "fund:025330": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_025330.html"
          },
          "fund:026206": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026206.html"
          },
          "fund:026207": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026207.html"
          },
          "fund:026534": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026534.html"
          },
          "fund:026535": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026535.html"
          },
          "fund:027164": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027164.html"
          },
          "fund:027165": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027165.html"
          },
          "fund:027765": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027765.html"
          },
          "fund:027766": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027766.html"
          },
          "fund:110031": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110031.html"
          },
          "fund:118002": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_118002.html"
          },
          "fund:158042": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_158042.html"
          },
          "fund:159100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159100.html"
          },
          "fund:159202": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159202.html"
          },
          "fund:159303": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159303.html"
          },
          "fund:159329": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159329.html"
          },
          "fund:159502": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159502.html"
          },
          "fund:159518": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159518.html"
          },
          "fund:159529": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159529.html"
          },
          "fund:159557": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159557.html"
          },
          "fund:159561": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159561.html"
          },
          "fund:159605": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159605.html"
          },
          "fund:159607": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159607.html"
          },
          "fund:159615": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159615.html"
          },
          "fund:159687": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159687.html"
          },
          "fund:159688": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159688.html"
          },
          "fund:159699": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159699.html"
          },
          "fund:159740": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
          },
          "fund:159741": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159741.html"
          },
          "fund:159742": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159742.html"
          },
          "fund:159747": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159747.html"
          },
          "fund:159750": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159750.html"
          },
          "fund:159822": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159822.html"
          },
          "fund:159850": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159850.html"
          },
          "fund:159866": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159866.html"
          },
          "fund:159892": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159892.html"
          },
          "fund:159920": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159920.html"
          },
          "fund:160140": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160140.html"
          },
          "fund:160141": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160141.html"
          },
          "fund:160416": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160416.html"
          },
          "fund:160717": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160717.html"
          },
          "fund:160924": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160924.html"
          },
          "fund:161124": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161124.html"
          },
          "fund:161126": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161126.html"
          },
          "fund:161127": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161127.html"
          },
          "fund:161128": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161128.html"
          },
          "fund:161831": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161831.html"
          },
          "fund:162411": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162411.html"
          },
          "fund:162415": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162415.html"
          },
          "fund:164705": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164705.html"
          },
          "fund:164906": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164906.html"
          },
          "fund:510900": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510900.html"
          },
          "fund:513000": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513000.html"
          },
          "fund:513010": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
          },
          "fund:513030": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
          },
          "fund:513050": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513050.html"
          },
          "fund:513060": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513060.html"
          },
          "fund:513080": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513080.html"
          },
          "fund:513120": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513120.html"
          },
          "fund:513130": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513130.html"
          },
          "fund:513140": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513140.html"
          },
          "fund:513170": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
          },
          "fund:513180": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513180.html"
          },
          "fund:513210": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
          },
          "fund:513220": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513220.html"
          },
          "fund:513260": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513260.html"
          },
          "fund:513280": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513280.html"
          },
          "fund:513330": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513330.html"
          },
          "fund:513350": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513350.html"
          },
          "fund:513360": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513360.html"
          },
          "fund:513380": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
          },
          "fund:513400": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513400.html"
          },
          "fund:513520": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513520.html"
          },
          "fund:513530": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513530.html"
          },
          "fund:513580": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
          },
          "fund:513730": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
          },
          "fund:513810": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513810.html"
          },
          "fund:513890": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513890.html"
          },
          "fund:513950": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513950.html"
          },
          "fund:513970": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513970.html"
          },
          "fund:520500": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520500.html"
          },
          "fund:520520": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
          },
          "fund:520570": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520570.html"
          },
          "fund:520580": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520580.html"
          },
          "fund:520590": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520590.html"
          },
          "fund:520830": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520830.html"
          },
          "fund:520870": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520870.html"
          },
          "fund:520920": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520920.html"
          },
          "fund:539003": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539003.html"
          },
          "fund:019710": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019710.html"
          },
          "fund:050025": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050025.html"
          },
          "fund:161125": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161125.html"
          },
          "fund:018064": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018064.html"
          },
          "fund:096001": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_096001.html"
          },
          "fund:017641": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
          },
          "fund:007721": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
          },
          "fund:513500": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513500.html"
          },
          "fund:159655": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159655.html"
          },
          "fund:159612": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159612.html"
          },
          "fund:513650": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
          },
          "fund:160213": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160213.html"
          },
          "fund:270042": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270042.html"
          },
          "fund:040046": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040046.html"
          },
          "fund:000834": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
          },
          "fund:161130": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161130.html"
          },
          "fund:539001": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539001.html"
          },
          "fund:015299": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
          },
          "fund:016055": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
          },
          "fund:016532": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016532.html"
          },
          "fund:016452": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
          },
          "fund:018043": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018043.html"
          },
          "fund:019172": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019172.html"
          },
          "fund:019547": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019547.html"
          },
          "fund:019524": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019524.html"
          },
          "fund:018966": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018966.html"
          },
          "fund:019441": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019441.html"
          },
          "fund:017091": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017091.html"
          },
          "fund:017894": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
          },
          "fund:017436": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
          },
          "fund:513100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513100.html"
          },
          "fund:159941": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159941.html"
          },
          "fund:513300": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513300.html"
          },
          "fund:513390": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513390.html"
          },
          "fund:513110": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
          },
          "fund:159660": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159660.html"
          },
          "fund:159501": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159501.html"
          },
          "fund:159659": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159659.html"
          },
          "fund:159513": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159513.html"
          },
          "fund:159696": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159696.html"
          },
          "fund:159632": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159632.html"
          },
          "fund:513870": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513870.html"
          },
          "fund:159509": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159509.html"
          },
          "fund:513290": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
          },
          "fund:519981": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519981.html"
          },
          "fund:513850": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
          },
          "fund:159577": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-29",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159577.html"
          },
          "fund:002236": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002236.html"
          },
          "fund:006593": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006593.html"
          },
          "fund:003016": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003016.html"
          },
          "fund:005994": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
          },
          "fund:003986": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003986.html"
          },
          "fund:006048": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006048.html"
          },
          "fund:001050": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
          },
          "fund:007028": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007028.html"
          },
          "fund:004945": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004945.html"
          },
          "fund:006611": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
          },
          "fund:006214": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
          },
          "fund:002311": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002311.html"
          },
          "fund:006682": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006682.html"
          },
          "fund:161017": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161017.html"
          },
          "fund:001556": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001556.html"
          },
          "fund:162216": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162216.html"
          },
          "fund:000478": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
          },
          "fund:673100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673100.html"
          },
          "fund:000656": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000656.html"
          },
          "fund:001074": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001074.html"
          },
          "fund:003015": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003015.html"
          },
          "fund:166802": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166802.html"
          },
          "fund:007044": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
          },
          "fund:310318": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310318.html"
          },
          "fund:163407": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163407.html"
          },
          "fund:162213": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162213.html"
          },
          "fund:001015": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
          },
          "fund:000312": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000312.html"
          },
          "fund:007275": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
          },
          "fund:050002": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050002.html"
          },
          "fund:160807": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160807.html"
          },
          "fund:165310": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165310.html"
          },
          "fund:519116": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519116.html"
          },
          "fund:000311": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000311.html"
          },
          "fund:002310": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002310.html"
          },
          "fund:000512": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000512.html"
          },
          "fund:160706": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160706.html"
          },
          "fund:110030": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110030.html"
          },
          "fund:200002": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200002.html"
          },
          "fund:161121": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161121.html"
          },
          "fund:161723": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161723.html"
          },
          "fund:161029": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161029.html"
          },
          "fund:005788": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005788.html"
          },
          "fund:217027": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217027.html"
          },
          "fund:161039": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161039.html"
          },
          "fund:005313": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005313.html"
          },
          "fund:004194": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004194.html"
          },
          "fund:005561": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
          },
          "fund:161907": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161907.html"
          },
          "fund:100032": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100032.html"
          },
          "fund:213010": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213010.html"
          },
          "fund:519100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519100.html"
          },
          "fund:163808": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163808.html"
          },
          "fund:410008": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
          },
          "fund:310398": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310398.html"
          },
          "fund:006248": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006248.html"
          },
          "fund:050021": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050021.html"
          },
          "fund:001879": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001879.html"
          },
          "fund:110026": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110026.html"
          },
          "fund:161613": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161613.html"
          },
          "fund:001420": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001420.html"
          },
          "fund:159977": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159977.html"
          },
          "fund:159957": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159957.html"
          },
          "fund:159971": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159971.html"
          },
          "fund:159958": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159958.html"
          },
          "fund:159964": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159964.html"
          },
          "fund:159961": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159961.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-12-30",
            "sourceUrl": null
          }
        },
        "navUpdated": 2,
        "navWarnings": {},
        "returnsUpdated": 47,
        "returnsRetained": {
          "001668": "本次曲线缺已核验收益窗口，保留原收益及其日期",
          "100055": "本次曲线缺已核验收益窗口，保留原收益及其日期",
          "160723": "本次曲线缺已核验收益窗口，保留原收益及其日期",
          "161129": "本次曲线缺已核验收益窗口，保留原收益及其日期",
          "002891": "本次曲线缺已核验收益窗口，保留原收益及其日期",
          "006150": "本次曲线缺已核验收益窗口，保留原收益及其日期"
        },
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2027-01-01T01:27:45+00:00",
      "asOf": "2026-12-31",
      "records": 79,
      "metadataWarnings": [
        {
          "symbol": "AAPL",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "MSFT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "GOOGL",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "AMZN",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "META",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "AVGO",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "NFLX",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ORCL",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "CRM",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ADBE",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "INTU",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ADP",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "V",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "MA",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "SPGI",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "COST",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "WMT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "PG",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "KO",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "PEP",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "MCD",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "HD",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "JPM",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "BRK-B",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "LLY",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "JNJ",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ABBV",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "UNH",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ISRG",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ABT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "XOM",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "CVX",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "NEE",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "DUK",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "PM",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "O",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "VZ",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "CAT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "DE",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "GE",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ETN",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "GEV",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "AMD",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ANET",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "PLTR",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "CRWD",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "APP",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "HOOD",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ALAB",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "TXN",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "QCOM",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "AMAT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "LRCX",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "NVDA",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "TSM",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "MU",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "LITE",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "TSLA",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "SPCX",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "COHR",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "RDDT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "VRT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "CDNS",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "KLAC",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "FTNT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "NOW",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "MCO",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "MSCI",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "CTAS",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ROP",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "PH",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "FAST",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "CPRT",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ADSK",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "JBL",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "LIN",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "WM",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "APH",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        },
        {
          "symbol": "ODFL",
          "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
        }
      ],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MSFT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；GOOGL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AMZN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；META priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AVGO priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NFLX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ORCL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CRM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ADBE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；INTU priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ADP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；V priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MA priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；SPGI priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；COST priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；WMT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PG priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；KO priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PEP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MCD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；HD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；JPM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；BRK-B priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LLY priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；JNJ priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ABBV priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；UNH priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ISRG priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ABT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；XOM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CVX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NEE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；DUK priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；O priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；VZ priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CAT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；DE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；GE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ETN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；GEV priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AMD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ANET priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PLTR priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CRWD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；APP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；HOOD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ALAB priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；TXN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；QCOM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AMAT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LRCX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NVDA priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；TSM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MU priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LITE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；TSLA priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；SPCX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；COHR priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；RDDT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；VRT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CDNS priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；KLAC priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；FTNT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NOW priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MCO priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MSCI priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CTAS priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ROP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PH priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；FAST priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CPRT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ADSK priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；JBL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LIN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；WM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；APH priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ODFL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 23.28
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2027-01-01T01:27:45+00:00",
        "asOf": "2026-12-31",
        "records": 79,
        "metadataWarnings": [
          {
            "symbol": "AAPL",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "MSFT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "GOOGL",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "AMZN",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "META",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "AVGO",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "NFLX",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ORCL",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "CRM",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ADBE",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "INTU",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ADP",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "V",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "MA",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "SPGI",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "COST",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "WMT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "PG",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "KO",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "PEP",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "MCD",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "HD",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "JPM",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "BRK-B",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "LLY",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "JNJ",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ABBV",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "UNH",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ISRG",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ABT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "XOM",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "CVX",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "NEE",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "DUK",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "PM",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "O",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "VZ",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "CAT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "DE",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "GE",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ETN",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "GEV",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "AMD",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ANET",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "PLTR",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "CRWD",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "APP",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "HOOD",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ALAB",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "TXN",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "QCOM",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "AMAT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "LRCX",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "NVDA",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "TSM",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "MU",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "LITE",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "TSLA",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "SPCX",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "COHR",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "RDDT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "VRT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "CDNS",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "KLAC",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "FTNT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "NOW",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "MCO",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "MSCI",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "CTAS",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ROP",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "PH",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "FAST",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "CPRT",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ADSK",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "JBL",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "LIN",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "WM",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "APH",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          },
          {
            "symbol": "ODFL",
            "message": "priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版"
          }
        ],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MSFT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；GOOGL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AMZN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；META priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AVGO priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NFLX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ORCL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CRM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ADBE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；INTU priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ADP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；V priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MA priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；SPGI priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；COST priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；WMT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PG priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；KO priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PEP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MCD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；HD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；JPM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；BRK-B priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LLY priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；JNJ priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ABBV priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；UNH priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ISRG priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ABT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；XOM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CVX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NEE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；DUK priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；O priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；VZ priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CAT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；DE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；GE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ETN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；GEV priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AMD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ANET priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PLTR priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CRWD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；APP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；HOOD priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ALAB priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；TXN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；QCOM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；AMAT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LRCX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NVDA priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；TSM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MU priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LITE priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；TSLA priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；SPCX priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；COHR priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；RDDT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；VRT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CDNS priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；KLAC priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；FTNT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；NOW priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MCO priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；MSCI priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CTAS priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ROP priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；PH priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；FAST priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；CPRT priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ADSK priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；JBL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；LIN priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；WM priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；APH priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版；ODFL priceAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；returnAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；riskAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；valuationAsOf 来源返回 2026-12-30，早于已发布的 2026-12-31；保留上一版",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 23.28
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:24+00:00",
      "exitCode": 0,
      "seconds": 0.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:24+00:00",
        "exitCode": 0,
        "seconds": 0.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:29+00:00",
      "exitCode": 0,
      "seconds": 5.15,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:29+00:00",
        "exitCode": 0,
        "seconds": 5.15,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:25+00:00",
      "exitCode": 0,
      "seconds": 1.52,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:25+00:00",
        "exitCode": 0,
        "seconds": 1.52,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:32+00:00",
      "exitCode": 0,
      "seconds": 1.98,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:32+00:00",
        "exitCode": 0,
        "seconds": 1.98,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:27+00:00",
      "exitCode": 0,
      "seconds": 2.94,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:27+00:00",
        "exitCode": 0,
        "seconds": 2.94,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:30+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 6.37
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:30+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 6.37
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2027-01-01T01:27:22+00:00",
      "mode": "online",
      "records": 1,
      "requested": 1690,
      "failures": {
        "501099": "批量净值证券身份不符：501099",
        "000001": "批量接口缺该基金的有效净值",
        "000006": "批量接口缺该基金的有效净值",
        "000011": "批量接口缺该基金的有效净值",
        "000014": "批量接口缺该基金的有效净值",
        "000020": "批量接口缺该基金的有效净值",
        "000021": "批量接口缺该基金的有效净值",
        "000029": "批量接口缺该基金的有效净值",
        "000039": "批量接口缺该基金的有效净值",
        "000047": "批量接口缺该基金的有效净值",
        "000061": "批量接口缺该基金的有效净值",
        "000071": "批量接口缺该基金的有效净值",
        "000082": "批量接口缺该基金的有效净值",
        "000083": "批量接口缺该基金的有效净值",
        "000107": "批量接口缺该基金的有效净值",
        "000118": "批量接口缺该基金的有效净值",
        "000122": "批量接口缺该基金的有效净值",
        "000124": "批量接口缺该基金的有效净值",
        "000127": "批量接口缺该基金的有效净值",
        "000130": "批量接口缺该基金的有效净值",
        "000136": "批量接口缺该基金的有效净值",
        "000143": "批量接口缺该基金的有效净值",
        "000165": "批量接口缺该基金的有效净值",
        "000171": "批量接口缺该基金的有效净值",
        "000172": "批量接口缺该基金的有效净值",
        "000173": "批量接口缺该基金的有效净值",
        "000179": "批量接口缺该基金的有效净值",
        "000184": "批量接口缺该基金的有效净值",
        "000189": "批量接口缺该基金的有效净值",
        "000199": "批量接口缺该基金的有效净值",
        "000219": "批量接口缺该基金的有效净值",
        "000220": "批量接口缺该基金的有效净值",
        "000242": "批量接口缺该基金的有效净值",
        "000254": "批量接口缺该基金的有效净值",
        "000259": "批量接口缺该基金的有效净值",
        "000263": "批量接口缺该基金的有效净值",
        "000270": "批量接口缺该基金的有效净值",
        "000279": "批量接口缺该基金的有效净值",
        "000294": "批量接口缺该基金的有效净值",
        "000308": "批量接口缺该基金的有效净值",
        "000311": "批量接口缺该基金的有效净值",
        "000312": "批量接口缺该基金的有效净值",
        "000327": "批量接口缺该基金的有效净值",
        "000336": "批量接口缺该基金的有效净值",
        "000339": "批量接口缺该基金的有效净值",
        "000354": "批量接口缺该基金的有效净值",
        "000362": "批量接口缺该基金的有效净值",
        "000368": "批量接口缺该基金的有效净值",
        "000369": "批量接口缺该基金的有效净值",
        "000385": "批量接口缺该基金的有效净值",
        "000390": "批量接口缺该基金的有效净值",
        "000404": "批量接口缺该基金的有效净值",
        "000406": "批量接口缺该基金的有效净值",
        "000408": "批量接口缺该基金的有效净值",
        "000409": "批量接口缺该基金的有效净值",
        "000411": "批量接口缺该基金的有效净值",
        "000418": "批量接口缺该基金的有效净值",
        "000431": "批量接口缺该基金的有效净值",
        "000436": "批量接口缺该基金的有效净值",
        "000452": "批量接口缺该基金的有效净值",
        "000457": "批量接口缺该基金的有效净值",
        "000462": "批量接口缺该基金的有效净值",
        "000471": "批量接口缺该基金的有效净值",
        "000478": "批量接口缺该基金的有效净值",
        "000480": "批量接口缺该基金的有效净值",
        "000512": "批量接口缺该基金的有效净值",
        "000513": "批量接口缺该基金的有效净值",
        "000520": "批量接口缺该基金的有效净值",
        "000523": "批量接口缺该基金的有效净值",
        "000524": "批量接口缺该基金的有效净值",
        "000527": "批量接口缺该基金的有效净值",
        "000531": "批量接口缺该基金的有效净值",
        "000532": "批量接口缺该基金的有效净值",
        "000534": "批量接口缺该基金的有效净值",
        "000535": "批量接口缺该基金的有效净值",
        "000541": "批量接口缺该基金的有效净值",
        "000547": "批量接口缺该基金的有效净值",
        "000566": "批量接口缺该基金的有效净值",
        "000573": "批量接口缺该基金的有效净值",
        "000574": "批量接口缺该基金的有效净值",
        "000577": "批量接口缺该基金的有效净值",
        "000584": "批量接口缺该基金的有效净值",
        "000586": "批量接口缺该基金的有效净值",
        "000592": "批量接口缺该基金的有效净值",
        "000594": "批量接口缺该基金的有效净值",
        "000595": "批量接口缺该基金的有效净值",
        "000598": "批量接口缺该基金的有效净值",
        "000601": "批量接口缺该基金的有效净值",
        "000603": "批量接口缺该基金的有效净值",
        "000609": "批量接口缺该基金的有效净值",
        "000612": "批量接口缺该基金的有效净值",
        "000614": "批量接口缺该基金的有效净值",
        "000628": "批量接口缺该基金的有效净值",
        "000634": "批量接口缺该基金的有效净值",
        "000652": "批量接口缺该基金的有效净值",
        "000656": "批量接口缺该基金的有效净值",
        "000663": "批量接口缺该基金的有效净值",
        "000668": "批量接口缺该基金的有效净值",
        "000688": "批量接口缺该基金的有效净值",
        "000689": "批量接口缺该基金的有效净值",
        "000697": "批量接口缺该基金的有效净值",
        "000711": "批量接口缺该基金的有效净值",
        "000714": "批量接口缺该基金的有效净值",
        "000717": "批量接口缺该基金的有效净值",
        "000727": "批量接口缺该基金的有效净值",
        "000729": "批量接口缺该基金的有效净值",
        "000739": "批量接口缺该基金的有效净值",
        "000742": "批量接口缺该基金的有效净值",
        "000751": "批量接口缺该基金的有效净值",
        "000756": "批量接口缺该基金的有效净值",
        "000778": "批量接口缺该基金的有效净值",
        "000803": "批量接口缺该基金的有效净值",
        "000805": "批量接口缺该基金的有效净值",
        "000823": "批量接口缺该基金的有效净值",
        "000824": "批量接口缺该基金的有效净值",
        "000828": "批量接口缺该基金的有效净值",
        "000831": "批量接口缺该基金的有效净值",
        "000834": "批量接口缺该基金的有效净值",
        "000835": "批量接口缺该基金的有效净值",
        "000849": "批量接口缺该基金的有效净值",
        "000866": "批量接口缺该基金的有效净值",
        "000877": "批量接口缺该基金的有效净值",
        "000916": "批量接口缺该基金的有效净值",
        "000924": "批量接口缺该基金的有效净值",
        "000925": "批量接口缺该基金的有效净值",
        "000928": "批量接口缺该基金的有效净值",
        "000934": "批量接口缺该基金的有效净值",
        "000939": "批量接口缺该基金的有效净值",
        "000940": "批量接口缺该基金的有效净值",
        "000960": "批量接口缺该基金的有效净值",
        "000961": "批量接口缺该基金的有效净值",
        "000963": "批量接口缺该基金的有效净值",
        "000965": "批量接口缺该基金的有效净值",
        "000967": "批量接口缺该基金的有效净值",
        "000969": "批量接口缺该基金的有效净值",
        "000970": "批量接口缺该基金的有效净值",
        "000973": "批量接口缺该基金的有效净值",
        "000977": "批量接口缺该基金的有效净值",
        "000979": "批量接口缺该基金的有效净值",
        "000991": "批量接口缺该基金的有效净值",
        "000993": "批量接口缺该基金的有效净值",
        "001001": "批量接口缺该基金的有效净值",
        "001003": "批量接口缺该基金的有效净值",
        "001008": "批量接口缺该基金的有效净值",
        "001009": "批量接口缺该基金的有效净值",
        "001015": "批量接口缺该基金的有效净值",
        "001018": "批量接口缺该基金的有效净值",
        "001028": "批量接口缺该基金的有效净值",
        "001036": "批量接口缺该基金的有效净值",
        "001039": "批量接口缺该基金的有效净值",
        "001043": "批量接口缺该基金的有效净值",
        "001044": "批量接口缺该基金的有效净值",
        "001048": "批量接口缺该基金的有效净值",
        "001050": "批量接口缺该基金的有效净值",
        "001053": "批量接口缺该基金的有效净值",
        "001060": "批量接口缺该基金的有效净值",
        "001070": "批量接口缺该基金的有效净值",
        "001071": "批量接口缺该基金的有效净值",
        "001072": "批量接口缺该基金的有效净值",
        "001074": "批量接口缺该基金的有效净值",
        "001076": "批量接口缺该基金的有效净值",
        "001092": "批量接口缺该基金的有效净值",
        "001103": "批量接口缺该基金的有效净值",
        "001105": "批量接口缺该基金的有效净值",
        "001112": "批量接口缺该基金的有效净值",
        "001117": "批量接口缺该基金的有效净值",
        "001125": "批量接口缺该基金的有效净值",
        "001126": "批量接口缺该基金的有效净值",
        "001144": "批量接口缺该基金的有效净值",
        "001156": "批量接口缺该基金的有效净值",
        "001158": "批量接口缺该基金的有效净值",
        "001163": "批量接口缺该基金的有效净值",
        "001167": "批量接口缺该基金的有效净值",
        "001170": "批量接口缺该基金的有效净值",
        "001171": "批量接口缺该基金的有效净值",
        "001173": "批量接口缺该基金的有效净值",
        "001181": "批量接口缺该基金的有效净值",
        "001182": "批量接口缺该基金的有效净值",
        "001184": "批量接口缺该基金的有效净值",
        "001186": "批量接口缺该基金的有效净值",
        "001188": "批量接口缺该基金的有效净值",
        "001194": "批量接口缺该基金的有效净值",
        "001198": "批量接口缺该基金的有效净值",
        "001208": "批量接口缺该基金的有效净值",
        "001215": "批量接口缺该基金的有效净值",
        "001216": "批量接口缺该基金的有效净值",
        "001222": "批量接口缺该基金的有效净值",
        "001224": "批量接口缺该基金的有效净值",
        "001227": "批量接口缺该基金的有效净值",
        "001236": "批量接口缺该基金的有效净值",
        "001244": "批量接口缺该基金的有效净值",
        "001256": "批量接口缺该基金的有效净值",
        "001257": "批量接口缺该基金的有效净值",
        "001272": "批量接口缺该基金的有效净值",
        "001279": "批量接口缺该基金的有效净值",
        "001287": "批量接口缺该基金的有效净值",
        "001298": "批量接口缺该基金的有效净值",
        "001302": "批量接口缺该基金的有效净值",
        "001313": "批量接口缺该基金的有效净值",
        "001322": "批量接口缺该基金的有效净值",
        "001323": "批量接口缺该基金的有效净值",
        "001342": "批量接口缺该基金的有效净值",
        "001345": "批量接口缺该基金的有效净值",
        "001366": "批量接口缺该基金的有效净值",
        "001370": "批量接口缺该基金的有效净值",
        "001373": "批量接口缺该基金的有效净值",
        "001382": "批量接口缺该基金的有效净值",
        "001396": "批量接口缺该基金的有效净值",
        "001397": "批量接口缺该基金的有效净值",
        "001404": "批量接口缺该基金的有效净值",
        "001410": "批量接口缺该基金的有效净值",
        "001411": "批量接口缺该基金的有效净值",
        "001417": "批量接口缺该基金的有效净值",
        "001420": "批量接口缺该基金的有效净值",
        "001426": "批量接口缺该基金的有效净值",
        "001433": "批量接口缺该基金的有效净值",
        "001437": "批量接口缺该基金的有效净值",
        "001445": "批量接口缺该基金的有效净值",
        "001471": "批量接口缺该基金的有效净值",
        "001473": "批量接口缺该基金的有效净值",
        "001475": "批量接口缺该基金的有效净值",
        "001476": "批量接口缺该基金的有效净值",
        "001480": "批量接口缺该基金的有效净值",
        "001487": "批量接口缺该基金的有效净值",
        "001490": "批量接口缺该基金的有效净值",
        "001496": "批量接口缺该基金的有效净值",
        "001500": "批量接口缺该基金的有效净值",
        "001508": "批量接口缺该基金的有效净值",
        "001511": "批量接口缺该基金的有效净值",
        "001513": "批量接口缺该基金的有效净值",
        "001528": "批量接口缺该基金的有效净值",
        "001532": "批量接口缺该基金的有效净值",
        "001534": "批量接口缺该基金的有效净值",
        "001535": "批量接口缺该基金的有效净值",
        "001536": "批量接口缺该基金的有效净值",
        "001538": "批量接口缺该基金的有效净值",
        "001541": "批量接口缺该基金的有效净值",
        "001542": "批量接口缺该基金的有效净值",
        "001556": "批量接口缺该基金的有效净值",
        "001558": "批量接口缺该基金的有效净值",
        "001562": "批量接口缺该基金的有效净值",
        "001564": "批量接口缺该基金的有效净值",
        "001576": "批量接口缺该基金的有效净值",
        "001577": "批量接口缺该基金的有效净值",
        "001581": "批量接口缺该基金的有效净值",
        "001603": "批量接口缺该基金的有效净值",
        "001605": "批量接口缺该基金的有效净值",
        "001606": "批量接口缺该基金的有效净值",
        "001613": "批量接口缺该基金的有效净值",
        "001616": "批量接口缺该基金的有效净值",
        "001617": "批量接口缺该基金的有效净值",
        "001637": "批量接口缺该基金的有效净值",
        "001650": "批量接口缺该基金的有效净值",
        "001651": "批量接口缺该基金的有效净值",
        "001656": "批量接口缺该基金的有效净值",
        "001664": "批量接口缺该基金的有效净值",
        "001667": "批量接口缺该基金的有效净值",
        "001668": "批量接口缺该基金的有效净值",
        "001672": "批量接口缺该基金的有效净值",
        "001677": "批量接口缺该基金的有效净值",
        "001678": "批量接口缺该基金的有效净值",
        "001692": "批量接口缺该基金的有效净值",
        "001694": "批量接口缺该基金的有效净值",
        "001702": "批量接口缺该基金的有效净值",
        "001703": "批量接口缺该基金的有效净值",
        "001704": "批量接口缺该基金的有效净值",
        "001705": "批量接口缺该基金的有效净值",
        "001712": "批量接口缺该基金的有效净值",
        "001714": "批量接口缺该基金的有效净值",
        "001717": "批量接口缺该基金的有效净值",
        "001718": "批量接口缺该基金的有效净值",
        "001723": "批量接口缺该基金的有效净值",
        "001725": "批量接口缺该基金的有效净值",
        "001728": "批量接口缺该基金的有效净值",
        "001736": "批量接口缺该基金的有效净值",
        "001740": "批量接口缺该基金的有效净值",
        "001741": "批量接口缺该基金的有效净值",
        "001743": "批量接口缺该基金的有效净值",
        "001749": "批量接口缺该基金的有效净值",
        "001751": "批量接口缺该基金的有效净值",
        "001753": "批量接口缺该基金的有效净值",
        "001759": "批量接口缺该基金的有效净值",
        "001765": "批量接口缺该基金的有效净值",
        "001790": "批量接口缺该基金的有效净值",
        "001801": "批量接口缺该基金的有效净值",
        "001808": "批量接口缺该基金的有效净值",
        "001810": "批量接口缺该基金的有效净值",
        "001811": "批量接口缺该基金的有效净值",
        "001815": "批量接口缺该基金的有效净值",
        "001822": "批量接口缺该基金的有效净值",
        "001832": "批量接口缺该基金的有效净值",
        "001852": "批量接口缺该基金的有效净值",
        "001856": "批量接口缺该基金的有效净值",
        "001858": "批量接口缺该基金的有效净值",
        "001862": "批量接口缺该基金的有效净值",
        "001875": "批量接口缺该基金的有效净值",
        "001878": "批量接口缺该基金的有效净值",
        "001879": "批量接口缺该基金的有效净值",
        "001892": "批量接口缺该基金的有效净值",
        "001898": "批量接口缺该基金的有效净值",
        "001915": "批量接口缺该基金的有效净值",
        "001917": "批量接口缺该基金的有效净值",
        "001933": "批量接口缺该基金的有效净值",
        "001951": "批量接口缺该基金的有效净值",
        "001955": "批量接口缺该基金的有效净值",
        "001956": "批量接口缺该基金的有效净值",
        "001959": "批量接口缺该基金的有效净值",
        "001974": "批量接口缺该基金的有效净值",
        "001975": "批量接口缺该基金的有效净值",
        "001980": "批量接口缺该基金的有效净值",
        "001985": "批量接口缺该基金的有效净值",
        "001990": "批量接口缺该基金的有效净值",
        "002001": "批量接口缺该基金的有效净值",
        "002011": "批量接口缺该基金的有效净值",
        "002021": "批量接口缺该基金的有效净值",
        "002031": "批量接口缺该基金的有效净值",
        "002049": "批量接口缺该基金的有效净值",
        "002064": "批量接口缺该基金的有效净值",
        "002095": "批量接口缺该基金的有效净值",
        "002121": "批量接口缺该基金的有效净值",
        "002124": "批量接口缺该基金的有效净值",
        "002125": "批量接口缺该基金的有效净值",
        "002137": "批量接口缺该基金的有效净值",
        "002152": "批量接口缺该基金的有效净值",
        "002160": "批量接口缺该基金的有效净值",
        "002168": "批量接口缺该基金的有效净值",
        "002179": "批量接口缺该基金的有效净值",
        "002181": "批量接口缺该基金的有效净值",
        "002190": "批量接口缺该基金的有效净值",
        "002210": "批量接口缺该基金的有效净值",
        "002229": "批量接口缺该基金的有效净值",
        "002236": "批量接口缺该基金的有效净值",
        "002244": "批量接口缺该基金的有效净值",
        "002251": "批量接口缺该基金的有效净值",
        "002252": "批量接口缺该基金的有效净值",
        "002256": "批量接口缺该基金的有效净值",
        "002258": "批量接口缺该基金的有效净值",
        "002272": "批量接口缺该基金的有效净值",
        "002281": "批量接口缺该基金的有效净值",
        "002288": "批量接口缺该基金的有效净值",
        "002289": "批量接口缺该基金的有效净值",
        "002291": "批量接口缺该基金的有效净值",
        "002292": "批量接口缺该基金的有效净值",
        "002300": "批量接口缺该基金的有效净值",
        "002310": "批量接口缺该基金的有效净值",
        "002311": "批量接口缺该基金的有效净值",
        "002340": "批量接口缺该基金的有效净值",
        "002345": "批量接口缺该基金的有效净值",
        "002350": "批量接口缺该基金的有效净值",
        "002351": "批量接口缺该基金的有效净值",
        "002358": "批量接口缺该基金的有效净值",
        "002405": "批量接口缺该基金的有效净值",
        "002407": "批量接口缺该基金的有效净值",
        "002420": "批量接口缺该基金的有效净值",
        "002446": "批量接口缺该基金的有效净值",
        "002450": "批量接口缺该基金的有效净值",
        "002459": "批量接口缺该基金的有效净值",
        "002482": "批量接口缺该基金的有效净值",
        "002537": "批量接口缺该基金的有效净值",
        "002542": "批量接口缺该基金的有效净值",
        "002545": "批量接口缺该基金的有效净值",
        "002560": "批量接口缺该基金的有效净值",
        "002562": "批量接口缺该基金的有效净值",
        "002563": "批量接口缺该基金的有效净值",
        "002597": "批量接口缺该基金的有效净值",
        "002620": "批量接口缺该基金的有效净值",
        "002669": "批量接口缺该基金的有效净值",
        "002692": "批量接口缺该基金的有效净值",
        "002738": "批量接口缺该基金的有效净值",
        "002768": "批量接口缺该基金的有效净值",
        "002770": "批量接口缺该基金的有效净值",
        "002772": "批量接口缺该基金的有效净值",
        "002801": "批量接口缺该基金的有效净值",
        "002808": "批量接口缺该基金的有效净值",
        "002833": "批量接口缺该基金的有效净值",
        "002846": "批量接口缺该基金的有效净值",
        "002851": "批量接口缺该基金的有效净值",
        "002891": "批量接口缺该基金的有效净值",
        "002900": "批量接口缺该基金的有效净值",
        "002910": "批量接口缺该基金的有效净值",
        "002924": "批量接口缺该基金的有效净值",
        "002969": "批量接口缺该基金的有效净值",
        "002980": "批量接口缺该基金的有效净值",
        "003015": "批量接口缺该基金的有效净值",
        "003016": "批量接口缺该基金的有效净值",
        "003025": "批量接口缺该基金的有效净值",
        "003032": "批量接口缺该基金的有效净值",
        "003069": "批量接口缺该基金的有效净值",
        "003092": "批量接口缺该基金的有效净值",
        "003133": "批量接口缺该基金的有效净值",
        "003165": "批量接口缺该基金的有效净值",
        "003175": "批量接口缺该基金的有效净值",
        "003291": "批量接口缺该基金的有效净值",
        "003293": "批量接口缺该基金的有效净值",
        "003304": "批量接口缺该基金的有效净值",
        "003359": "批量接口缺该基金的有效净值",
        "003378": "批量接口缺该基金的有效净值",
        "003396": "批量接口缺该基金的有效净值",
        "003401": "批量接口缺该基金的有效净值",
        "003501": "批量接口缺该基金的有效净值",
        "003504": "批量接口缺该基金的有效净值",
        "003516": "批量接口缺该基金的有效净值",
        "003593": "批量接口缺该基金的有效净值",
        "003598": "批量接口缺该基金的有效净值",
        "003624": "批量接口缺该基金的有效净值",
        "003745": "批量接口缺该基金的有效净值",
        "003822": "批量接口缺该基金的有效净值",
        "003834": "批量接口缺该基金的有效净值",
        "003839": "批量接口缺该基金的有效净值",
        "003853": "批量接口缺该基金的有效净值",
        "003857": "批量接口缺该基金的有效净值",
        "003882": "批量接口缺该基金的有效净值",
        "003961": "批量接口缺该基金的有效净值",
        "003984": "批量接口缺该基金的有效净值",
        "003986": "批量接口缺该基金的有效净值",
        "004075": "批量接口缺该基金的有效净值",
        "004119": "批量接口缺该基金的有效净值",
        "004138": "批量接口缺该基金的有效净值",
        "004148": "批量接口缺该基金的有效净值",
        "004194": "批量接口缺该基金的有效净值",
        "004206": "批量接口缺该基金的有效净值",
        "004243": "批量接口缺该基金的有效净值",
        "004263": "批量接口缺该基金的有效净值",
        "004320": "批量接口缺该基金的有效净值",
        "004355": "批量接口缺该基金的有效净值",
        "004357": "批量接口缺该基金的有效净值",
        "004374": "批量接口缺该基金的有效净值",
        "004390": "批量接口缺该基金的有效净值",
        "004393": "批量接口缺该基金的有效净值",
        "004394": "批量接口缺该基金的有效净值",
        "004423": "批量接口缺该基金的有效净值",
        "004427": "批量接口缺该基金的有效净值",
        "004448": "批量接口缺该基金的有效净值",
        "004450": "批量接口缺该基金的有效净值",
        "004475": "批量接口缺该基金的有效净值",
        "004476": "批量接口缺该基金的有效净值",
        "004604": "批量接口缺该基金的有效净值",
        "004616": "批量接口缺该基金的有效净值",
        "004640": "批量接口缺该基金的有效净值",
        "004641": "批量接口缺该基金的有效净值",
        "004666": "批量接口缺该基金的有效净值",
        "004674": "批量接口缺该基金的有效净值",
        "004685": "批量接口缺该基金的有效净值",
        "004698": "批量接口缺该基金的有效净值",
        "004707": "批量接口缺该基金的有效净值",
        "004745": "批量接口缺该基金的有效净值",
        "004784": "批量接口缺该基金的有效净值",
        "004788": "批量接口缺该基金的有效净值",
        "004812": "批量接口缺该基金的有效净值",
        "004814": "批量接口缺该基金的有效净值",
        "004818": "批量接口缺该基金的有效净值",
        "004848": "批量接口缺该基金的有效净值",
        "004890": "批量接口缺该基金的有效净值",
        "004905": "批量接口缺该基金的有效净值",
        "004945": "批量接口缺该基金的有效净值",
        "004958": "批量接口缺该基金的有效净值",
        "004986": "批量接口缺该基金的有效净值",
        "005001": "批量接口缺该基金的有效净值",
        "005009": "批量接口缺该基金的有效净值",
        "005041": "批量接口缺该基金的有效净值",
        "005075": "批量接口缺该基金的有效净值",
        "005090": "批量接口缺该基金的有效净值",
        "005094": "批量接口缺该基金的有效净值",
        "005109": "批量接口缺该基金的有效净值",
        "005119": "批量接口缺该基金的有效净值",
        "005121": "批量接口缺该基金的有效净值",
        "005128": "批量接口缺该基金的有效净值",
        "005136": "批量接口缺该基金的有效净值",
        "005161": "批量接口缺该基金的有效净值",
        "005176": "批量接口缺该基金的有效净值",
        "005225": "批量接口缺该基金的有效净值",
        "005244": "批量接口缺该基金的有效净值",
        "005251": "批量接口缺该基金的有效净值",
        "005262": "批量接口缺该基金的有效净值",
        "005267": "批量接口缺该基金的有效净值",
        "005268": "批量接口缺该基金的有效净值",
        "005273": "批量接口缺该基金的有效净值",
        "005299": "批量接口缺该基金的有效净值",
        "005301": "批量接口缺该基金的有效净值",
        "005303": "批量接口缺该基金的有效净值",
        "005310": "批量接口缺该基金的有效净值",
        "005311": "批量接口缺该基金的有效净值",
        "005313": "批量接口缺该基金的有效净值",
        "005399": "批量接口缺该基金的有效净值",
        "005402": "批量接口缺该基金的有效净值",
        "005421": "批量接口缺该基金的有效净值",
        "005457": "批量接口缺该基金的有效净值",
        "005472": "批量接口缺该基金的有效净值",
        "005534": "批量接口缺该基金的有效净值",
        "005544": "批量接口缺该基金的有效净值",
        "005550": "批量接口缺该基金的有效净值",
        "005561": "批量接口缺该基金的有效净值",
        "005576": "批量接口缺该基金的有效净值",
        "005596": "批量接口缺该基金的有效净值",
        "005598": "批量接口缺该基金的有效净值",
        "005613": "批量接口缺该基金的有效净值",
        "005616": "批量接口缺该基金的有效净值",
        "005630": "批量接口缺该基金的有效净值",
        "005634": "批量接口缺该基金的有效净值",
        "005635": "批量接口缺该基金的有效净值",
        "005660": "批量接口缺该基金的有效净值",
        "005668": "批量接口缺该基金的有效净值",
        "005669": "批量接口缺该基金的有效净值",
        "005675": "批量接口缺该基金的有效净值",
        "005676": "批量接口缺该基金的有效净值",
        "005680": "批量接口缺该基金的有效净值",
        "005682": "批量接口缺该基金的有效净值",
        "005698": "批量接口缺该基金的有效净值",
        "005711": "批量接口缺该基金的有效净值",
        "005717": "批量接口缺该基金的有效净值",
        "005729": "批量接口缺该基金的有效净值",
        "005730": "批量接口缺该基金的有效净值",
        "005732": "批量接口缺该基金的有效净值",
        "005738": "批量接口缺该基金的有效净值",
        "005739": "批量接口缺该基金的有效净值",
        "005741": "批量接口缺该基金的有效净值",
        "005742": "批量接口缺该基金的有效净值",
        "005743": "批量接口缺该基金的有效净值",
        "005760": "批量接口缺该基金的有效净值",
        "005777": "批量接口缺该基金的有效净值",
        "005788": "批量接口缺该基金的有效净值",
        "005794": "批量接口缺该基金的有效净值",
        "005805": "批量接口缺该基金的有效净值",
        "005809": "批量接口缺该基金的有效净值",
        "005810": "批量接口缺该基金的有效净值",
        "005819": "批量接口缺该基金的有效净值",
        "005821": "批量接口缺该基金的有效净值",
        "005826": "批量接口缺该基金的有效净值",
        "005840": "批量接口缺该基金的有效净值",
        "005844": "批量接口缺该基金的有效净值",
        "005851": "批量接口缺该基金的有效净值",
        "005875": "批量接口缺该基金的有效净值",
        "005876": "批量接口缺该基金的有效净值",
        "005903": "批量接口缺该基金的有效净值",
        "005904": "批量接口缺该基金的有效净值",
        "005908": "批量接口缺该基金的有效净值",
        "005911": "批量接口缺该基金的有效净值",
        "005914": "批量接口缺该基金的有效净值",
        "005927": "批量接口缺该基金的有效净值",
        "005939": "批量接口缺该基金的有效净值",
        "005955": "批量接口缺该基金的有效净值",
        "005962": "批量接口缺该基金的有效净值",
        "005967": "批量接口缺该基金的有效净值",
        "005968": "批量接口缺该基金的有效净值",
        "005994": "批量接口缺该基金的有效净值",
        "006002": "批量接口缺该基金的有效净值",
        "006013": "批量接口缺该基金的有效净值",
        "006025": "批量接口缺该基金的有效净值",
        "006034": "批量接口缺该基金的有效净值",
        "006048": "批量接口缺该基金的有效净值",
        "006075": "批量接口缺该基金的有效净值",
        "006081": "批量接口缺该基金的有效净值",
        "006100": "批量接口缺该基金的有效净值",
        "006111": "批量接口缺该基金的有效净值",
        "006122": "批量接口缺该基金的有效净值",
        "006128": "批量接口缺该基金的有效净值",
        "006132": "批量接口缺该基金的有效净值",
        "006150": "批量接口缺该基金的有效净值",
        "006154": "批量接口缺该基金的有效净值",
        "006158": "批量接口缺该基金的有效净值",
        "006165": "批量接口缺该基金的有效净值",
        "006195": "批量接口缺该基金的有效净值",
        "006214": "批量接口缺该基金的有效净值",
        "006218": "批量接口缺该基金的有效净值",
        "006243": "批量接口缺该基金的有效净值",
        "006248": "批量接口缺该基金的有效净值",
        "006250": "批量接口缺该基金的有效净值",
        "006257": "批量接口缺该基金的有效净值",
        "006259": "批量接口缺该基金的有效净值",
        "006263": "批量接口缺该基金的有效净值",
        "006265": "批量接口缺该基金的有效净值",
        "006266": "批量接口缺该基金的有效净值",
        "006274": "批量接口缺该基金的有效净值",
        "006281": "批量接口缺该基金的有效净值",
        "006282": "批量接口缺该基金的有效净值",
        "006299": "批量接口缺该基金的有效净值",
        "006308": "批量接口缺该基金的有效净值",
        "006314": "批量接口缺该基金的有效净值",
        "006327": "批量接口缺该基金的有效净值",
        "006328": "批量接口缺该基金的有效净值",
        "006336": "批量接口缺该基金的有效净值",
        "006341": "批量接口缺该基金的有效净值",
        "006348": "批量接口缺该基金的有效净值",
        "006371": "批量接口缺该基金的有效净值",
        "006373": "批量接口缺该基金的有效净值",
        "006381": "批量接口缺该基金的有效净值",
        "006392": "批量接口缺该基金的有效净值",
        "006429": "批量接口缺该基金的有效净值",
        "006430": "批量接口缺该基金的有效净值",
        "006479": "批量接口缺该基金的有效净值",
        "006502": "批量接口缺该基金的有效净值",
        "006522": "批量接口缺该基金的有效净值",
        "006527": "批量接口缺该基金的有效净值",
        "006533": "批量接口缺该基金的有效净值",
        "006551": "批量接口缺该基金的有效净值",
        "006555": "批量接口缺该基金的有效净值",
        "006567": "批量接口缺该基金的有效净值",
        "006580": "批量接口缺该基金的有效净值",
        "006593": "批量接口缺该基金的有效净值",
        "006603": "批量接口缺该基金的有效净值",
        "006608": "批量接口缺该基金的有效净值",
        "006611": "批量接口缺该基金的有效净值",
        "006624": "批量接口缺该基金的有效净值",
        "006648": "批量接口缺该基金的有效净值",
        "006682": "批量接口缺该基金的有效净值",
        "006729": "批量接口缺该基金的有效净值",
        "006748": "批量接口缺该基金的有效净值",
        "006751": "批量接口缺该基金的有效净值",
        "006769": "批量接口缺该基金的有效净值",
        "006796": "批量接口缺该基金的有效净值",
        "006809": "批量接口缺该基金的有效净值",
        "006868": "批量接口缺该基金的有效净值",
        "006879": "批量接口缺该基金的有效净值",
        "006881": "批量接口缺该基金的有效净值",
        "006887": "批量接口缺该基金的有效净值",
        "006904": "批量接口缺该基金的有效净值",
        "006909": "批量接口缺该基金的有效净值",
        "006921": "批量接口缺该基金的有效净值",
        "006976": "批量接口缺该基金的有效净值",
        "007028": "批量接口缺该基金的有效净值",
        "007044": "批量接口缺该基金的有效净值",
        "007119": "批量接口缺该基金的有效净值",
        "007126": "批量接口缺该基金的有效净值",
        "007137": "批量接口缺该基金的有效净值",
        "007139": "批量接口缺该基金的有效净值",
        "007146": "批量接口缺该基金的有效净值",
        "007271": "批量接口缺该基金的有效净值",
        "007275": "批量接口缺该基金的有效净值",
        "007280": "批量接口缺该基金的有效净值",
        "007300": "批量接口缺该基金的有效净值",
        "007305": "批量接口缺该基金的有效净值",
        "007340": "批量接口缺该基金的有效净值",
        "007343": "批量接口缺该基金的有效净值",
        "007345": "批量接口缺该基金的有效净值",
        "007346": "批量接口缺该基金的有效净值",
        "007349": "批量接口缺该基金的有效净值",
        "007353": "批量接口缺该基金的有效净值",
        "007355": "批量接口缺该基金的有效净值",
        "007431": "批量接口缺该基金的有效净值",
        "007449": "批量接口缺该基金的有效净值",
        "007460": "批量接口缺该基金的有效净值",
        "007466": "批量接口缺该基金的有效净值",
        "007470": "批量接口缺该基金的有效净值",
        "007474": "批量接口缺该基金的有效净值",
        "007484": "批量接口缺该基金的有效净值",
        "007490": "批量接口缺该基金的有效净值",
        "007497": "批量接口缺该基金的有效净值",
        "007549": "批量接口缺该基金的有效净值",
        "007593": "批量接口缺该基金的有效净值",
        "007639": "批量接口缺该基金的有效净值",
        "007664": "批量接口缺该基金的有效净值",
        "007685": "批量接口缺该基金的有效净值",
        "007721": "批量接口缺该基金的有效净值",
        "007737": "批量接口缺该基金的有效净值",
        "007751": "批量接口缺该基金的有效净值",
        "007777": "批量接口缺该基金的有效净值",
        "007817": "批量接口缺该基金的有效净值",
        "007844": "批量接口缺该基金的有效净值",
        "007872": "批量接口缺该基金的有效净值",
        "007873": "批量接口缺该基金的有效净值",
        "007937": "批量接口缺该基金的有效净值",
        "008009": "批量接口缺该基金的有效净值",
        "008253": "批量接口缺该基金的有效净值",
        "008326": "批量接口缺该基金的有效净值",
        "008401": "批量接口缺该基金的有效净值",
        "008528": "批量接口缺该基金的有效净值",
        "008657": "批量接口缺该基金的有效净值",
        "008706": "批量接口缺该基金的有效净值",
        "008971": "批量接口缺该基金的有效净值",
        "008980": "批量接口缺该基金的有效净值",
        "008988": "批量接口缺该基金的有效净值",
        "009008": "批量接口缺该基金的有效净值",
        "009049": "批量接口缺该基金的有效净值",
        "009062": "批量接口缺该基金的有效净值",
        "009108": "批量接口缺该基金的有效净值",
        "009189": "批量接口缺该基金的有效净值",
        "009225": "批量接口缺该基金的有效净值",
        "009226": "批量接口缺该基金的有效净值",
        "009644": "批量接口缺该基金的有效净值",
        "009707": "批量接口缺该基金的有效净值",
        "009891": "批量接口缺该基金的有效净值",
        "009931": "批量接口缺该基金的有效净值",
        "009975": "批量接口缺该基金的有效净值",
        "010115": "批量接口缺该基金的有效净值",
        "010391": "批量接口缺该基金的有效净值",
        "010761": "批量接口缺该基金的有效净值",
        "010789": "批量接口缺该基金的有效净值",
        "011144": "批量接口缺该基金的有效净值",
        "011369": "批量接口缺该基金的有效净值",
        "011891": "批量接口缺该基金的有效净值",
        "012348": "批量接口缺该基金的有效净值",
        "012349": "批量接口缺该基金的有效净值",
        "012570": "批量接口缺该基金的有效净值",
        "012571": "批量接口缺该基金的有效净值",
        "012752": "批量接口缺该基金的有效净值",
        "012804": "批量接口缺该基金的有效净值",
        "012805": "批量接口缺该基金的有效净值",
        "012860": "批量接口缺该基金的有效净值",
        "012864": "批量接口缺该基金的有效净值",
        "012866": "批量接口缺该基金的有效净值",
        "012868": "批量接口缺该基金的有效净值",
        "012870": "批量接口缺该基金的有效净值",
        "012920": "批量接口缺该基金的有效净值",
        "012979": "批量接口缺该基金的有效净值",
        "012980": "批量接口缺该基金的有效净值",
        "013107": "批量接口缺该基金的有效净值",
        "013127": "批量接口缺该基金的有效净值",
        "013128": "批量接口缺该基金的有效净值",
        "013171": "批量接口缺该基金的有效净值",
        "013172": "批量接口缺该基金的有效净值",
        "013238": "批量接口缺该基金的有效净值",
        "013308": "批量接口缺该基金的有效净值",
        "013309": "批量接口缺该基金的有效净值",
        "013369": "批量接口缺该基金的有效净值",
        "013402": "批量接口缺该基金的有效净值",
        "013403": "批量接口缺该基金的有效净值",
        "013721": "批量接口缺该基金的有效净值",
        "013840": "批量接口缺该基金的有效净值",
        "013945": "批量接口缺该基金的有效净值",
        "014023": "批量接口缺该基金的有效净值",
        "014191": "批量接口缺该基金的有效净值",
        "014341": "批量接口缺该基金的有效净值",
        "014424": "批量接口缺该基金的有效净值",
        "014425": "批量接口缺该基金的有效净值",
        "014438": "批量接口缺该基金的有效净值",
        "014439": "批量接口缺该基金的有效净值",
        "014611": "批量接口缺该基金的有效净值",
        "014727": "批量接口缺该基金的有效净值",
        "014736": "批量接口缺该基金的有效净值",
        "014807": "批量接口缺该基金的有效净值",
        "014854": "批量接口缺该基金的有效净值",
        "014915": "批量接口缺该基金的有效净值",
        "014978": "批量接口缺该基金的有效净值",
        "014982": "批量接口缺该基金的有效净值",
        "015016": "批量接口缺该基金的有效净值",
        "015096": "批量接口缺该基金的有效净值",
        "015282": "批量接口缺该基金的有效净值",
        "015283": "批量接口缺该基金的有效净值",
        "015299": "批量接口缺该基金的有效净值",
        "015300": "批量接口缺该基金的有效净值",
        "015310": "批量接口缺该基金的有效净值",
        "015311": "批量接口缺该基金的有效净值",
        "015368": "批量接口缺该基金的有效净值",
        "015546": "批量接口缺该基金的有效净值",
        "015967": "批量接口缺该基金的有效净值",
        "016055": "批量接口缺该基金的有效净值",
        "016057": "批量接口缺该基金的有效净值",
        "016157": "批量接口缺该基金的有效净值",
        "016237": "批量接口缺该基金的有效净值",
        "016278": "批量接口缺该基金的有效净值",
        "016280": "批量接口缺该基金的有效净值",
        "016370": "批量接口缺该基金的有效净值",
        "016372": "批量接口缺该基金的有效净值",
        "016452": "批量接口缺该基金的有效净值",
        "016453": "批量接口缺该基金的有效净值",
        "016470": "批量接口缺该基金的有效净值",
        "016485": "批量接口缺该基金的有效净值",
        "016500": "批量接口缺该基金的有效净值",
        "016507": "批量接口缺该基金的有效净值",
        "016532": "批量接口缺该基金的有效净值",
        "016533": "批量接口缺该基金的有效净值",
        "016558": "批量接口缺该基金的有效净值",
        "016664": "批量接口缺该基金的有效净值",
        "016668": "批量接口缺该基金的有效净值",
        "016701": "批量接口缺该基金的有效净值",
        "016729": "批量接口缺该基金的有效净值",
        "016970": "批量接口缺该基金的有效净值",
        "016971": "批量接口缺该基金的有效净值",
        "017028": "批量接口缺该基金的有效净值",
        "017030": "批量接口缺该基金的有效净值",
        "017075": "批量接口缺该基金的有效净值",
        "017086": "批量接口缺该基金的有效净值",
        "017091": "批量接口缺该基金的有效净值",
        "017093": "批量接口缺该基金的有效净值",
        "017102": "批量接口缺该基金的有效净值",
        "017192": "批量接口缺该基金的有效净值",
        "017436": "批量接口缺该基金的有效净值",
        "017469": "批量接口缺该基金的有效净值",
        "017488": "批量接口缺该基金的有效净值",
        "017490": "批量接口缺该基金的有效净值",
        "017559": "批量接口缺该基金的有效净值",
        "017573": "批量接口缺该基金的有效净值",
        "017639": "批量接口缺该基金的有效净值",
        "017641": "批量接口缺该基金的有效净值",
        "017644": "批量接口缺该基金的有效净值",
        "017723": "批量接口缺该基金的有效净值",
        "017730": "批量接口缺该基金的有效净值",
        "017737": "批量接口缺该基金的有效净值",
        "017744": "批量接口缺该基金的有效净值",
        "017746": "批量接口缺该基金的有效净值",
        "017794": "批量接口缺该基金的有效净值",
        "017801": "批量接口缺该基金的有效净值",
        "017828": "批量接口缺该基金的有效净值",
        "017894": "批量接口缺该基金的有效净值",
        "017895": "批量接口缺该基金的有效净值",
        "017960": "批量接口缺该基金的有效净值",
        "018000": "批量接口缺该基金的有效净值",
        "018043": "批量接口缺该基金的有效净值",
        "018044": "批量接口缺该基金的有效净值",
        "018064": "批量接口缺该基金的有效净值",
        "018065": "批量接口缺该基金的有效净值",
        "018078": "批量接口缺该基金的有效净值",
        "018079": "批量接口缺该基金的有效净值",
        "018122": "批量接口缺该基金的有效净值",
        "018124": "批量接口缺该基金的有效净值",
        "018167": "批量接口缺该基金的有效净值",
        "018177": "批量接口缺该基金的有效净值",
        "018194": "批量接口缺该基金的有效净值",
        "018200": "批量接口缺该基金的有效净值",
        "018201": "批量接口缺该基金的有效净值",
        "018287": "批量接口缺该基金的有效净值",
        "018294": "批量接口缺该基金的有效净值",
        "018300": "批量接口缺该基金的有效净值",
        "018325": "批量接口缺该基金的有效净值",
        "018411": "批量接口缺该基金的有效净值",
        "018432": "批量接口缺该基金的有效净值",
        "018433": "批量接口缺该基金的有效净值",
        "018442": "批量接口缺该基金的有效净值",
        "018475": "批量接口缺该基金的有效净值",
        "018476": "批量接口缺该基金的有效净值",
        "018504": "批量接口缺该基金的有效净值",
        "018523": "批量接口缺该基金的有效净值",
        "018524": "批量接口缺该基金的有效净值",
        "018577": "批量接口缺该基金的有效净值",
        "018578": "批量接口缺该基金的有效净值",
        "018611": "批量接口缺该基金的有效净值",
        "018738": "批量接口缺该基金的有效净值",
        "018851": "批量接口缺该基金的有效净值",
        "018853": "批量接口缺该基金的有效净值",
        "018868": "批量接口缺该基金的有效净值",
        "018876": "批量接口缺该基金的有效净值",
        "018966": "批量接口缺该基金的有效净值",
        "018967": "批量接口缺该基金的有效净值",
        "018993": "批量接口缺该基金的有效净值",
        "019071": "批量接口缺该基金的有效净值",
        "019102": "批量接口缺该基金的有效净值",
        "019103": "批量接口缺该基金的有效净值",
        "019118": "批量接口缺该基金的有效净值",
        "019172": "批量接口缺该基金的有效净值",
        "019173": "批量接口缺该基金的有效净值",
        "019228": "批量接口缺该基金的有效净值",
        "019305": "批量接口缺该基金的有效净值",
        "019441": "批量接口缺该基金的有效净值",
        "019442": "批量接口缺该基金的有效净值",
        "019454": "批量接口缺该基金的有效净值",
        "019455": "批量接口缺该基金的有效净值",
        "019495": "批量接口缺该基金的有效净值",
        "019524": "批量接口缺该基金的有效净值",
        "019525": "批量接口缺该基金的有效净值",
        "019547": "批量接口缺该基金的有效净值",
        "019548": "批量接口缺该基金的有效净值",
        "019670": "批量接口缺该基金的有效净值",
        "019671": "批量接口缺该基金的有效净值",
        "019710": "批量接口缺该基金的有效净值",
        "019736": "批量接口缺该基金的有效净值",
        "019737": "批量接口缺该基金的有效净值",
        "019936": "批量接口缺该基金的有效净值",
        "019937": "批量接口缺该基金的有效净值",
        "020003": "批量接口缺该基金的有效净值",
        "020005": "批量接口缺该基金的有效净值",
        "020009": "批量接口缺该基金的有效净值",
        "020010": "批量接口缺该基金的有效净值",
        "020015": "批量接口缺该基金的有效净值",
        "020018": "批量接口缺该基金的有效净值",
        "020023": "批量接口缺该基金的有效净值",
        "020515": "批量接口缺该基金的有效净值",
        "020516": "批量接口缺该基金的有效净值",
        "020621": "批量接口缺该基金的有效净值",
        "020622": "批量接口缺该基金的有效净值",
        "020634": "批量接口缺该基金的有效净值",
        "020635": "批量接口缺该基金的有效净值",
        "020712": "批量接口缺该基金的有效净值",
        "020713": "批量接口缺该基金的有效净值",
        "020743": "批量接口缺该基金的有效净值",
        "020744": "批量接口缺该基金的有效净值",
        "020988": "批量接口缺该基金的有效净值",
        "020989": "批量接口缺该基金的有效净值",
        "021000": "批量接口缺该基金的有效净值",
        "021044": "批量接口缺该基金的有效净值",
        "021045": "批量接口缺该基金的有效净值",
        "021053": "批量接口缺该基金的有效净值",
        "021189": "批量接口缺该基金的有效净值",
        "021190": "批量接口缺该基金的有效净值",
        "021539": "批量接口缺该基金的有效净值",
        "021540": "批量接口缺该基金的有效净值",
        "021583": "批量接口缺该基金的有效净值",
        "021584": "批量接口缺该基金的有效净值",
        "021633": "批量接口缺该基金的有效净值",
        "021634": "批量接口缺该基金的有效净值",
        "021658": "批量接口缺该基金的有效净值",
        "021659": "批量接口缺该基金的有效净值",
        "021773": "批量接口缺该基金的有效净值",
        "021778": "批量接口缺该基金的有效净值",
        "021838": "批量接口缺该基金的有效净值",
        "022005": "批量接口缺该基金的有效净值",
        "022121": "批量接口缺该基金的有效净值",
        "022122": "批量接口缺该基金的有效净值",
        "022325": "批量接口缺该基金的有效净值",
        "022326": "批量接口缺该基金的有效净值",
        "022525": "批量接口缺该基金的有效净值",
        "022647": "批量接口缺该基金的有效净值",
        "022664": "批量接口缺该基金的有效净值",
        "022680": "批量接口缺该基金的有效净值",
        "022681": "批量接口缺该基金的有效净值",
        "023034": "批量接口缺该基金的有效净值",
        "023035": "批量接口缺该基金的有效净值",
        "023073": "批量接口缺该基金的有效净值",
        "023074": "批量接口缺该基金的有效净值",
        "023242": "批量接口缺该基金的有效净值",
        "023243": "批量接口缺该基金的有效净值",
        "023373": "批量接口缺该基金的有效净值",
        "023422": "批量接口缺该基金的有效净值",
        "023763": "批量接口缺该基金的有效净值",
        "023764": "批量接口缺该基金的有效净值",
        "024055": "批量接口缺该基金的有效净值",
        "024056": "批量接口缺该基金的有效净值",
        "024148": "批量接口缺该基金的有效净值",
        "024149": "批量接口缺该基金的有效净值",
        "024166": "批量接口缺该基金的有效净值",
        "024167": "批量接口缺该基金的有效净值",
        "024237": "批量接口缺该基金的有效净值",
        "024393": "批量接口缺该基金的有效净值",
        "024394": "批量接口缺该基金的有效净值",
        "025330": "批量接口缺该基金的有效净值",
        "026206": "批量接口缺该基金的有效净值",
        "026207": "批量接口缺该基金的有效净值",
        "026534": "批量接口缺该基金的有效净值",
        "026535": "批量接口缺该基金的有效净值",
        "027164": "批量接口缺该基金的有效净值",
        "027165": "批量接口缺该基金的有效净值",
        "027765": "批量接口缺该基金的有效净值",
        "027766": "批量接口缺该基金的有效净值",
        "040001": "批量接口缺该基金的有效净值",
        "040002": "批量接口缺该基金的有效净值",
        "040005": "批量接口缺该基金的有效净值",
        "040008": "批量接口缺该基金的有效净值",
        "040009": "批量接口缺该基金的有效净值",
        "040011": "批量接口缺该基金的有效净值",
        "040012": "批量接口缺该基金的有效净值",
        "040015": "批量接口缺该基金的有效净值",
        "040016": "批量接口缺该基金的有效净值",
        "040022": "批量接口缺该基金的有效净值",
        "040025": "批量接口缺该基金的有效净值",
        "040035": "批量接口缺该基金的有效净值",
        "040046": "批量接口缺该基金的有效净值",
        "050001": "批量接口缺该基金的有效净值",
        "050002": "批量接口缺该基金的有效净值",
        "050004": "批量接口缺该基金的有效净值",
        "050009": "批量接口缺该基金的有效净值",
        "050010": "批量接口缺该基金的有效净值",
        "050011": "批量接口缺该基金的有效净值",
        "050021": "批量接口缺该基金的有效净值",
        "050023": "批量接口缺该基金的有效净值",
        "050025": "批量接口缺该基金的有效净值",
        "050111": "批量接口缺该基金的有效净值",
        "070001": "批量接口缺该基金的有效净值",
        "070002": "批量接口缺该基金的有效净值",
        "070003": "批量接口缺该基金的有效净值",
        "070005": "批量接口缺该基金的有效净值",
        "070006": "批量接口缺该基金的有效净值",
        "070010": "批量接口缺该基金的有效净值",
        "070015": "批量接口缺该基金的有效净值",
        "070018": "批量接口缺该基金的有效净值",
        "070019": "批量接口缺该基金的有效净值",
        "070022": "批量接口缺该基金的有效净值",
        "070027": "批量接口缺该基金的有效净值",
        "070032": "批量接口缺该基金的有效净值",
        "080001": "批量接口缺该基金的有效净值",
        "080002": "批量接口缺该基金的有效净值",
        "080005": "批量接口缺该基金的有效净值",
        "080012": "批量接口缺该基金的有效净值",
        "090001": "批量接口缺该基金的有效净值",
        "090002": "批量接口缺该基金的有效净值",
        "090003": "批量接口缺该基金的有效净值",
        "090004": "批量接口缺该基金的有效净值",
        "090007": "批量接口缺该基金的有效净值",
        "090009": "批量接口缺该基金的有效净值",
        "090010": "批量接口缺该基金的有效净值",
        "090013": "批量接口缺该基金的有效净值",
        "090015": "批量接口缺该基金的有效净值",
        "090016": "批量接口缺该基金的有效净值",
        "090018": "批量接口缺该基金的有效净值",
        "090019": "批量接口缺该基金的有效净值",
        "092002": "批量接口缺该基金的有效净值",
        "096001": "批量接口缺该基金的有效净值",
        "100016": "批量接口缺该基金的有效净值",
        "100018": "批量接口缺该基金的有效净值",
        "100020": "批量接口缺该基金的有效净值",
        "100029": "批量接口缺该基金的有效净值",
        "100032": "批量接口缺该基金的有效净值",
        "100035": "批量接口缺该基金的有效净值",
        "100037": "批量接口缺该基金的有效净值",
        "100039": "批量接口缺该基金的有效净值",
        "100051": "批量接口缺该基金的有效净值",
        "100055": "批量接口缺该基金的有效净值",
        "100058": "批量接口缺该基金的有效净值",
        "100060": "批量接口缺该基金的有效净值",
        "100061": "批量接口缺该基金的有效净值",
        "110001": "批量接口缺该基金的有效净值",
        "110002": "批量接口缺该基金的有效净值",
        "110003": "批量接口缺该基金的有效净值",
        "110005": "批量接口缺该基金的有效净值",
        "110008": "批量接口缺该基金的有效净值",
        "110009": "批量接口缺该基金的有效净值",
        "110012": "批量接口缺该基金的有效净值",
        "110013": "批量接口缺该基金的有效净值",
        "110015": "批量接口缺该基金的有效净值",
        "110017": "批量接口缺该基金的有效净值",
        "110021": "批量接口缺该基金的有效净值",
        "110022": "批量接口缺该基金的有效净值",
        "110023": "批量接口缺该基金的有效净值",
        "110025": "批量接口缺该基金的有效净值",
        "110026": "批量接口缺该基金的有效净值",
        "110027": "批量接口缺该基金的有效净值",
        "110029": "批量接口缺该基金的有效净值",
        "110030": "批量接口缺该基金的有效净值",
        "110031": "批量接口缺该基金的有效净值",
        "110035": "批量接口缺该基金的有效净值",
        "112002": "批量接口缺该基金的有效净值",
        "118002": "批量接口缺该基金的有效净值",
        "121002": "批量接口缺该基金的有效净值",
        "121003": "批量接口缺该基金的有效净值",
        "121005": "批量接口缺该基金的有效净值",
        "121006": "批量接口缺该基金的有效净值",
        "121008": "批量接口缺该基金的有效净值",
        "121009": "批量接口缺该基金的有效净值",
        "121010": "批量接口缺该基金的有效净值",
        "121012": "批量接口缺该基金的有效净值",
        "128112": "批量接口缺该基金的有效净值",
        "150103": "批量接口缺该基金的有效净值",
        "150968": "批量接口缺该基金的有效净值",
        "151001": "批量接口缺该基金的有效净值",
        "158042": "批量接口缺该基金的有效净值",
        "159100": "批量接口缺该基金的有效净值",
        "159202": "批量接口缺该基金的有效净值",
        "159303": "批量接口缺该基金的有效净值",
        "159329": "批量接口缺该基金的有效净值",
        "159338": "批量接口缺该基金的有效净值",
        "159501": "批量接口缺该基金的有效净值",
        "159502": "批量接口缺该基金的有效净值",
        "159509": "批量接口缺该基金的有效净值",
        "159511": "批量接口缺该基金的有效净值",
        "159513": "批量接口缺该基金的有效净值",
        "159516": "批量接口缺该基金的有效净值",
        "159518": "批量接口缺该基金的有效净值",
        "159519": "批量接口缺该基金的有效净值",
        "159529": "批量接口缺该基金的有效净值",
        "159532": "批量接口缺该基金的有效净值",
        "159557": "批量接口缺该基金的有效净值",
        "159561": "批量接口缺该基金的有效净值",
        "159577": "批量接口缺该基金的有效净值",
        "159593": "批量接口缺该基金的有效净值",
        "159605": "批量接口缺该基金的有效净值",
        "159607": "批量接口缺该基金的有效净值",
        "159611": "批量接口缺该基金的有效净值",
        "159612": "批量接口缺该基金的有效净值",
        "159615": "批量接口缺该基金的有效净值",
        "159632": "批量接口缺该基金的有效净值",
        "159655": "批量接口缺该基金的有效净值",
        "159659": "批量接口缺该基金的有效净值",
        "159660": "批量接口缺该基金的有效净值",
        "159663": "批量接口缺该基金的有效净值",
        "159665": "批量接口缺该基金的有效净值",
        "159666": "批量接口缺该基金的有效净值",
        "159667": "批量接口缺该基金的有效净值",
        "159687": "批量接口缺该基金的有效净值",
        "159688": "批量接口缺该基金的有效净值",
        "159690": "批量接口缺该基金的有效净值",
        "159695": "批量接口缺该基金的有效净值",
        "159696": "批量接口缺该基金的有效净值",
        "159699": "批量接口缺该基金的有效净值",
        "159740": "批量接口缺该基金的有效净值",
        "159741": "批量接口缺该基金的有效净值",
        "159742": "批量接口缺该基金的有效净值",
        "159747": "批量接口缺该基金的有效净值",
        "159750": "批量接口缺该基金的有效净值",
        "159755": "批量接口缺该基金的有效净值",
        "159787": "批量接口缺该基金的有效净值",
        "159811": "批量接口缺该基金的有效净值",
        "159822": "批量接口缺该基金的有效净值",
        "159850": "批量接口缺该基金的有效净值",
        "159866": "批量接口缺该基金的有效净值",
        "159869": "批量接口缺该基金的有效净值",
        "159892": "批量接口缺该基金的有效净值",
        "159901": "批量接口缺该基金的有效净值",
        "159909": "批量接口缺该基金的有效净值",
        "159915": "批量接口缺该基金的有效净值",
        "159920": "批量接口缺该基金的有效净值",
        "159928": "批量接口缺该基金的有效净值",
        "159937": "批量接口缺该基金的有效净值",
        "159941": "批量接口缺该基金的有效净值",
        "159957": "批量接口缺该基金的有效净值",
        "159958": "批量接口缺该基金的有效净值",
        "159961": "批量接口缺该基金的有效净值",
        "159964": "批量接口缺该基金的有效净值",
        "159967": "批量接口缺该基金的有效净值",
        "159968": "批量接口缺该基金的有效净值",
        "159971": "批量接口缺该基金的有效净值",
        "159973": "批量接口缺该基金的有效净值",
        "159977": "批量接口缺该基金的有效净值",
        "159985": "批量接口缺该基金的有效净值",
        "159992": "批量接口缺该基金的有效净值",
        "159995": "批量接口缺该基金的有效净值",
        "159996": "批量接口缺该基金的有效净值",
        "159998": "批量接口缺该基金的有效净值",
        "160105": "批量接口缺该基金的有效净值",
        "160106": "批量接口缺该基金的有效净值",
        "160127": "批量接口缺该基金的有效净值",
        "160133": "批量接口缺该基金的有效净值",
        "160137": "批量接口缺该基金的有效净值",
        "160140": "批量接口缺该基金的有效净值",
        "160141": "批量接口缺该基金的有效净值",
        "160213": "批量接口缺该基金的有效净值",
        "160221": "批量接口缺该基金的有效净值",
        "160222": "批量接口缺该基金的有效净值",
        "160324": "批量接口缺该基金的有效净值",
        "160416": "批量接口缺该基金的有效净值",
        "160505": "批量接口缺该基金的有效净值",
        "160512": "批量接口缺该基金的有效净值",
        "160513": "批量接口缺该基金的有效净值",
        "160517": "批量接口缺该基金的有效净值",
        "160518": "批量接口缺该基金的有效净值",
        "160603": "批量接口缺该基金的有效净值",
        "160605": "批量接口缺该基金的有效净值",
        "160607": "批量接口缺该基金的有效净值",
        "160610": "批量接口缺该基金的有效净值",
        "160613": "批量接口缺该基金的有效净值",
        "160618": "批量接口缺该基金的有效净值",
        "160620": "批量接口缺该基金的有效净值",
        "160624": "批量接口缺该基金的有效净值",
        "160626": "批量接口缺该基金的有效净值",
        "160627": "批量接口缺该基金的有效净值",
        "160706": "批量接口缺该基金的有效净值",
        "160717": "批量接口缺该基金的有效净值",
        "160723": "批量接口缺该基金的有效净值",
        "160806": "批量接口缺该基金的有效净值",
        "160807": "批量接口缺该基金的有效净值",
        "160813": "批量接口缺该基金的有效净值",
        "160916": "批量接口缺该基金的有效净值",
        "160918": "批量接口缺该基金的有效净值",
        "160919": "批量接口缺该基金的有效净值",
        "160924": "批量接口缺该基金的有效净值",
        "161005": "批量接口缺该基金的有效净值",
        "161010": "批量接口缺该基金的有效净值",
        "161015": "批量接口缺该基金的有效净值",
        "161017": "批量接口缺该基金的有效净值",
        "161019": "批量接口缺该基金的有效净值",
        "161029": "批量接口缺该基金的有效净值",
        "161037": "批量接口缺该基金的有效净值",
        "161039": "批量接口缺该基金的有效净值",
        "161115": "批量接口缺该基金的有效净值",
        "161121": "批量接口缺该基金的有效净值",
        "161124": "批量接口缺该基金的有效净值",
        "161125": "批量接口缺该基金的有效净值",
        "161126": "批量接口缺该基金的有效净值",
        "161127": "批量接口缺该基金的有效净值",
        "161128": "批量接口缺该基金的有效净值",
        "161129": "批量接口缺该基金的有效净值",
        "161130": "批量接口缺该基金的有效净值",
        "161132": "批量接口缺该基金的有效净值",
        "161217": "批量接口缺该基金的有效净值",
        "161219": "批量接口缺该基金的有效净值",
        "161222": "批量接口缺该基金的有效净值",
        "161225": "批量接口缺该基金的有效净值",
        "161505": "批量接口缺该基金的有效净值",
        "161604": "批量接口缺该基金的有效净值",
        "161606": "批量接口缺该基金的有效净值",
        "161607": "批量接口缺该基金的有效净值",
        "161611": "批量接口缺该基金的有效净值",
        "161613": "批量接口缺该基金的有效净值",
        "161626": "批量接口缺该基金的有效净值",
        "161631": "批量接口缺该基金的有效净值",
        "161706": "批量接口缺该基金的有效净值",
        "161715": "批量接口缺该基金的有效净值",
        "161723": "批量接口缺该基金的有效净值",
        "161724": "批量接口缺该基金的有效净值",
        "161725": "批量接口缺该基金的有效净值",
        "161729": "批量接口缺该基金的有效净值",
        "161810": "批量接口缺该基金的有效净值",
        "161831": "批量接口缺该基金的有效净值",
        "161903": "批量接口缺该基金的有效净值",
        "161907": "批量接口缺该基金的有效净值",
        "161908": "批量接口缺该基金的有效净值",
        "161912": "批量接口缺该基金的有效净值",
        "162006": "批量接口缺该基金的有效净值",
        "162102": "批量接口缺该基金的有效净值",
        "162105": "批量接口缺该基金的有效净值",
        "162201": "批量接口缺该基金的有效净值",
        "162204": "批量接口缺该基金的有效净值",
        "162208": "批量接口缺该基金的有效净值",
        "162210": "批量接口缺该基金的有效净值",
        "162213": "批量接口缺该基金的有效净值",
        "162214": "批量接口缺该基金的有效净值",
        "162216": "批量接口缺该基金的有效净值",
        "162411": "批量接口缺该基金的有效净值",
        "162415": "批量接口缺该基金的有效净值",
        "162607": "批量接口缺该基金的有效净值",
        "162719": "批量接口缺该基金的有效净值",
        "163003": "批量接口缺该基金的有效净值",
        "163005": "批量接口缺该基金的有效净值",
        "163110": "批量接口缺该基金的有效净值",
        "163116": "批量接口缺该基金的有效净值",
        "163302": "批量接口缺该基金的有效净值",
        "163402": "批量接口缺该基金的有效净值",
        "163406": "批量接口缺该基金的有效净值",
        "163407": "批量接口缺该基金的有效净值",
        "163411": "批量接口缺该基金的有效净值",
        "163412": "批量接口缺该基金的有效净值",
        "163415": "批量接口缺该基金的有效净值",
        "163417": "批量接口缺该基金的有效净值",
        "163801": "批量接口缺该基金的有效净值",
        "163803": "批量接口缺该基金的有效净值",
        "163804": "批量接口缺该基金的有效净值",
        "163807": "批量接口缺该基金的有效净值",
        "163808": "批量接口缺该基金的有效净值",
        "163810": "批量接口缺该基金的有效净值",
        "163811": "批量接口缺该基金的有效净值",
        "163819": "批量接口缺该基金的有效净值",
        "163822": "批量接口缺该基金的有效净值",
        "164205": "批量接口缺该基金的有效净值",
        "164208": "批量接口缺该基金的有效净值",
        "164210": "批量接口缺该基金的有效净值",
        "164212": "批量接口缺该基金的有效净值",
        "164703": "批量接口缺该基金的有效净值",
        "164705": "批量接口缺该基金的有效净值",
        "164906": "批量接口缺该基金的有效净值",
        "165310": "批量接口缺该基金的有效净值",
        "165312": "批量接口缺该基金的有效净值",
        "165313": "批量接口缺该基金的有效净值",
        "165509": "批量接口缺该基金的有效净值",
        "165516": "批量接口缺该基金的有效净值",
        "165517": "批量接口缺该基金的有效净值",
        "165520": "批量接口缺该基金的有效净值",
        "165531": "批量接口缺该基金的有效净值",
        "166001": "批量接口缺该基金的有效净值",
        "166002": "批量接口缺该基金的有效净值",
        "166005": "批量接口缺该基金的有效净值",
        "166009": "批量接口缺该基金的有效净值",
        "166010": "批量接口缺该基金的有效净值",
        "166011": "批量接口缺该基金的有效净值",
        "166019": "批量接口缺该基金的有效净值",
        "166020": "批量接口缺该基金的有效净值",
        "166301": "批量接口缺该基金的有效净值",
        "166802": "批量接口缺该基金的有效净值",
        "167002": "批量接口缺该基金的有效净值",
        "168401": "批量接口缺该基金的有效净值",
        "168601": "批量接口缺该基金的有效净值",
        "169101": "批量接口缺该基金的有效净值",
        "169102": "批量接口缺该基金的有效净值",
        "169103": "批量接口缺该基金的有效净值",
        "169104": "批量接口缺该基金的有效净值",
        "169105": "批量接口缺该基金的有效净值",
        "180001": "批量接口缺该基金的有效净值",
        "180003": "批量接口缺该基金的有效净值",
        "180010": "批量接口缺该基金的有效净值",
        "180012": "批量接口缺该基金的有效净值",
        "180015": "批量接口缺该基金的有效净值",
        "180018": "批量接口缺该基金的有效净值",
        "180031": "批量接口缺该基金的有效净值",
        "200001": "批量接口缺该基金的有效净值",
        "200002": "批量接口缺该基金的有效净值",
        "200007": "批量接口缺该基金的有效净值",
        "200012": "批量接口缺该基金的有效净值",
        "200015": "批量接口缺该基金的有效净值",
        "202001": "批量接口缺该基金的有效净值",
        "202002": "批量接口缺该基金的有效净值",
        "202011": "批量接口缺该基金的有效净值",
        "202023": "批量接口缺该基金的有效净值",
        "202027": "批量接口缺该基金的有效净值",
        "202105": "批量接口缺该基金的有效净值",
        "202107": "批量接口缺该基金的有效净值",
        "202212": "批量接口缺该基金的有效净值",
        "202213": "批量接口缺该基金的有效净值",
        "206001": "批量接口缺该基金的有效净值",
        "206002": "批量接口缺该基金的有效净值",
        "206009": "批量接口缺该基金的有效净值",
        "206012": "批量接口缺该基金的有效净值",
        "206018": "批量接口缺该基金的有效净值",
        "210002": "批量接口缺该基金的有效净值",
        "210003": "批量接口缺该基金的有效净值",
        "210004": "批量接口缺该基金的有效净值",
        "213001": "批量接口缺该基金的有效净值",
        "213008": "批量接口缺该基金的有效净值",
        "213010": "批量接口缺该基金的有效净值",
        "217001": "批量接口缺该基金的有效净值",
        "217008": "批量接口缺该基金的有效净值",
        "217010": "批量接口缺该基金的有效净值",
        "217011": "批量接口缺该基金的有效净值",
        "217013": "批量接口缺该基金的有效净值",
        "217016": "批量接口缺该基金的有效净值",
        "217018": "批量接口缺该基金的有效净值",
        "217019": "批量接口缺该基金的有效净值",
        "217020": "批量接口缺该基金的有效净值",
        "217021": "批量接口缺该基金的有效净值",
        "217022": "批量接口缺该基金的有效净值",
        "217023": "批量接口缺该基金的有效净值",
        "217024": "批量接口缺该基金的有效净值",
        "217027": "批量接口缺该基金的有效净值",
        "229002": "批量接口缺该基金的有效净值",
        "233005": "批量接口缺该基金的有效净值",
        "233007": "批量接口缺该基金的有效净值",
        "233011": "批量接口缺该基金的有效净值",
        "240001": "批量接口缺该基金的有效净值",
        "240002": "批量接口缺该基金的有效净值",
        "240003": "批量接口缺该基金的有效净值",
        "240004": "批量接口缺该基金的有效净值",
        "240005": "批量接口缺该基金的有效净值",
        "240008": "批量接口缺该基金的有效净值",
        "240009": "批量接口缺该基金的有效净值",
        "240011": "批量接口缺该基金的有效净值",
        "240012": "批量接口缺该基金的有效净值",
        "240016": "批量接口缺该基金的有效净值",
        "240017": "批量接口缺该基金的有效净值",
        "240018": "批量接口缺该基金的有效净值",
        "240020": "批量接口缺该基金的有效净值",
        "240022": "批量接口缺该基金的有效净值",
        "255010": "批量接口缺该基金的有效净值",
        "257010": "批量接口缺该基金的有效净值",
        "257020": "批量接口缺该基金的有效净值",
        "257030": "批量接口缺该基金的有效净值",
        "257070": "批量接口缺该基金的有效净值",
        "260101": "批量接口缺该基金的有效净值",
        "260103": "批量接口缺该基金的有效净值",
        "260108": "批量接口缺该基金的有效净值",
        "260111": "批量接口缺该基金的有效净值",
        "260112": "批量接口缺该基金的有效净值",
        "260115": "批量接口缺该基金的有效净值",
        "260117": "批量接口缺该基金的有效净值",
        "270002": "批量接口缺该基金的有效净值",
        "270005": "批量接口缺该基金的有效净值",
        "270006": "批量接口缺该基金的有效净值",
        "270007": "批量接口缺该基金的有效净值",
        "270021": "批量接口缺该基金的有效净值",
        "270023": "批量接口缺该基金的有效净值",
        "270028": "批量接口缺该基金的有效净值",
        "270042": "批量接口缺该基金的有效净值",
        "288001": "批量接口缺该基金的有效净值",
        "288002": "批量接口缺该基金的有效净值",
        "288102": "批量接口缺该基金的有效净值",
        "290011": "批量接口缺该基金的有效净值",
        "310308": "批量接口缺该基金的有效净值",
        "310318": "批量接口缺该基金的有效净值",
        "310358": "批量接口缺该基金的有效净值",
        "310398": "批量接口缺该基金的有效净值",
        "320001": "批量接口缺该基金的有效净值",
        "320003": "批量接口缺该基金的有效净值",
        "320004": "批量接口缺该基金的有效净值",
        "320005": "批量接口缺该基金的有效净值",
        "320006": "批量接口缺该基金的有效净值",
        "320007": "批量接口缺该基金的有效净值",
        "320010": "批量接口缺该基金的有效净值",
        "320011": "批量接口缺该基金的有效净值",
        "320012": "批量接口缺该基金的有效净值",
        "320015": "批量接口缺该基金的有效净值",
        "320016": "批量接口缺该基金的有效净值",
        "320021": "批量接口缺该基金的有效净值",
        "320022": "批量接口缺该基金的有效净值",
        "340006": "批量接口缺该基金的有效净值",
        "340007": "批量接口缺该基金的有效净值",
        "340008": "批量接口缺该基金的有效净值",
        "340009": "批量接口缺该基金的有效净值",
        "360001": "批量接口缺该基金的有效净值",
        "360006": "批量接口缺该基金的有效净值",
        "360008": "批量接口缺该基金的有效净值",
        "360011": "批量接口缺该基金的有效净值",
        "360012": "批量接口缺该基金的有效净值",
        "360013": "批量接口缺该基金的有效净值",
        "360016": "批量接口缺该基金的有效净值",
        "370024": "批量接口缺该基金的有效净值",
        "370027": "批量接口缺该基金的有效净值",
        "373020": "批量接口缺该基金的有效净值",
        "375010": "批量接口缺该基金的有效净值",
        "377010": "批量接口缺该基金的有效净值",
        "377240": "批量接口缺该基金的有效净值",
        "378010": "批量接口缺该基金的有效净值",
        "379010": "批量接口缺该基金的有效净值",
        "380009": "批量接口缺该基金的有效净值",
        "398001": "批量接口缺该基金的有效净值",
        "398011": "批量接口缺该基金的有效净值",
        "400001": "批量接口缺该基金的有效净值",
        "400003": "批量接口缺该基金的有效净值",
        "400027": "批量接口缺该基金的有效净值",
        "410001": "批量接口缺该基金的有效净值",
        "410007": "批量接口缺该基金的有效净值",
        "410008": "批量接口缺该基金的有效净值",
        "420001": "批量接口缺该基金的有效净值",
        "420003": "批量接口缺该基金的有效净值",
        "420102": "批量接口缺该基金的有效净值",
        "450001": "批量接口缺该基金的有效净值",
        "450002": "批量接口缺该基金的有效净值",
        "450003": "批量接口缺该基金的有效净值",
        "450004": "批量接口缺该基金的有效净值",
        "450005": "批量接口缺该基金的有效净值",
        "450009": "批量接口缺该基金的有效净值",
        "450010": "批量接口缺该基金的有效净值",
        "457001": "批量接口缺该基金的有效净值",
        "460005": "批量接口缺该基金的有效净值",
        "460007": "批量接口缺该基金的有效净值",
        "460009": "批量接口缺该基金的有效净值",
        "470008": "批量接口缺该基金的有效净值",
        "470009": "批量接口缺该基金的有效净值",
        "470018": "批量接口缺该基金的有效净值",
        "470021": "批量接口缺该基金的有效净值",
        "470058": "批量接口缺该基金的有效净值",
        "470098": "批量接口缺该基金的有效净值",
        "481001": "批量接口缺该基金的有效净值",
        "481010": "批量接口缺该基金的有效净值",
        "481015": "批量接口缺该基金的有效净值",
        "481017": "批量接口缺该基金的有效净值",
        "483003": "批量接口缺该基金的有效净值",
        "485105": "批量接口缺该基金的有效净值",
        "485107": "批量接口缺该基金的有效净值",
        "485111": "批量接口缺该基金的有效净值",
        "487016": "批量接口缺该基金的有效净值",
        "487021": "批量接口缺该基金的有效净值",
        "501015": "批量接口缺该基金的有效净值",
        "501018": "批量接口缺该基金的有效净值",
        "501022": "批量接口缺该基金的有效净值",
        "501025": "批量接口缺该基金的有效净值",
        "501046": "批量接口缺该基金的有效净值",
        "501051": "批量接口缺该基金的有效净值",
        "501054": "批量接口缺该基金的有效净值",
        "501057": "批量接口缺该基金的有效净值",
        "501059": "批量接口缺该基金的有效净值",
        "501060": "批量接口缺该基金的有效净值",
        "501070": "批量接口缺该基金的有效净值",
        "501073": "批量接口缺该基金的有效净值",
        "501075": "批量接口缺该基金的有效净值",
        "501077": "批量接口缺该基金的有效净值",
        "501078": "批量接口缺该基金的有效净值",
        "501079": "批量接口缺该基金的有效净值",
        "501083": "批量接口缺该基金的有效净值",
        "501225": "批量接口缺该基金的有效净值",
        "501226": "批量接口缺该基金的有效净值",
        "501312": "批量接口缺该基金的有效净值",
        "506009": "批量接口缺该基金的有效净值",
        "510050": "批量接口缺该基金的有效净值",
        "510180": "批量接口缺该基金的有效净值",
        "510300": "批量接口缺该基金的有效净值",
        "510500": "批量接口缺该基金的有效净值",
        "510630": "批量接口缺该基金的有效净值",
        "510900": "批量接口缺该基金的有效净值",
        "511010": "批量接口缺该基金的有效净值",
        "512000": "批量接口缺该基金的有效净值",
        "512010": "批量接口缺该基金的有效净值",
        "512040": "批量接口缺该基金的有效净值",
        "512070": "批量接口缺该基金的有效净值",
        "512090": "批量接口缺该基金的有效净值",
        "512100": "批量接口缺该基金的有效净值",
        "512170": "批量接口缺该基金的有效净值",
        "512190": "批量接口缺该基金的有效净值",
        "512200": "批量接口缺该基金的有效净值",
        "512220": "批量接口缺该基金的有效净值",
        "512290": "批量接口缺该基金的有效净值",
        "512400": "批量接口缺该基金的有效净值",
        "512450": "批量接口缺该基金的有效净值",
        "512480": "批量接口缺该基金的有效净值",
        "512580": "批量接口缺该基金的有效净值",
        "512600": "批量接口缺该基金的有效净值",
        "512660": "批量接口缺该基金的有效净值",
        "512690": "批量接口缺该基金的有效净值",
        "512760": "批量接口缺该基金的有效净值",
        "512770": "批量接口缺该基金的有效净值",
        "512800": "批量接口缺该基金的有效净值",
        "512890": "批量接口缺该基金的有效净值",
        "513000": "批量接口缺该基金的有效净值",
        "513010": "批量接口缺该基金的有效净值",
        "513030": "批量接口缺该基金的有效净值",
        "513050": "批量接口缺该基金的有效净值",
        "513060": "批量接口缺该基金的有效净值",
        "513080": "批量接口缺该基金的有效净值",
        "513100": "批量接口缺该基金的有效净值",
        "513110": "批量接口缺该基金的有效净值",
        "513120": "批量接口缺该基金的有效净值",
        "513130": "批量接口缺该基金的有效净值",
        "513140": "批量接口缺该基金的有效净值",
        "513170": "批量接口缺该基金的有效净值",
        "513180": "批量接口缺该基金的有效净值",
        "513210": "批量接口缺该基金的有效净值",
        "513220": "批量接口缺该基金的有效净值",
        "513260": "批量接口缺该基金的有效净值",
        "513280": "批量接口缺该基金的有效净值",
        "513290": "批量接口缺该基金的有效净值",
        "513300": "批量接口缺该基金的有效净值",
        "513310": "批量接口缺该基金的有效净值",
        "513330": "批量接口缺该基金的有效净值",
        "513350": "批量接口缺该基金的有效净值",
        "513360": "批量接口缺该基金的有效净值",
        "513380": "批量接口缺该基金的有效净值",
        "513390": "批量接口缺该基金的有效净值",
        "513400": "批量接口缺该基金的有效净值",
        "513500": "批量接口缺该基金的有效净值",
        "513520": "批量接口缺该基金的有效净值",
        "513530": "批量接口缺该基金的有效净值",
        "513580": "批量接口缺该基金的有效净值",
        "513650": "批量接口缺该基金的有效净值",
        "513730": "批量接口缺该基金的有效净值",
        "513800": "批量接口缺该基金的有效净值",
        "513810": "批量接口缺该基金的有效净值",
        "513850": "批量接口缺该基金的有效净值",
        "513870": "批量接口缺该基金的有效净值",
        "513880": "批量接口缺该基金的有效净值",
        "513890": "批量接口缺该基金的有效净值",
        "513950": "批量接口缺该基金的有效净值",
        "513970": "批量接口缺该基金的有效净值",
        "515000": "批量接口缺该基金的有效净值",
        "515050": "批量接口缺该基金的有效净值",
        "515070": "批量接口缺该基金的有效净值",
        "515150": "批量接口缺该基金的有效净值",
        "515170": "批量接口缺该基金的有效净值",
        "515210": "批量接口缺该基金的有效净值",
        "515220": "批量接口缺该基金的有效净值",
        "515230": "批量接口缺该基金的有效净值",
        "515250": "批量接口缺该基金的有效净值",
        "515400": "批量接口缺该基金的有效净值",
        "515700": "批量接口缺该基金的有效净值",
        "515790": "批量接口缺该基金的有效净值",
        "515880": "批量接口缺该基金的有效净值",
        "516070": "批量接口缺该基金的有效净值",
        "516110": "批量接口缺该基金的有效净值",
        "516150": "批量接口缺该基金的有效净值",
        "516160": "批量接口缺该基金的有效净值",
        "516220": "批量接口缺该基金的有效净值",
        "516510": "批量接口缺该基金的有效净值",
        "516550": "批量接口缺该基金的有效净值",
        "516800": "批量接口缺该基金的有效净值",
        "516970": "批量接口缺该基金的有效净值",
        "518880": "批量接口缺该基金的有效净值",
        "519001": "批量接口缺该基金的有效净值",
        "519003": "批量接口缺该基金的有效净值",
        "519005": "批量接口缺该基金的有效净值",
        "519008": "批量接口缺该基金的有效净值",
        "519011": "批量接口缺该基金的有效净值",
        "519013": "批量接口缺该基金的有效净值",
        "519015": "批量接口缺该基金的有效净值",
        "519017": "批量接口缺该基金的有效净值",
        "519018": "批量接口缺该基金的有效净值",
        "519019": "批量接口缺该基金的有效净值",
        "519020": "批量接口缺该基金的有效净值",
        "519025": "批量接口缺该基金的有效净值",
        "519029": "批量接口缺该基金的有效净值",
        "519030": "批量接口缺该基金的有效净值",
        "519033": "批量接口缺该基金的有效净值",
        "519035": "批量接口缺该基金的有效净值",
        "519066": "批量接口缺该基金的有效净值",
        "519068": "批量接口缺该基金的有效净值",
        "519069": "批量接口缺该基金的有效净值",
        "519089": "批量接口缺该基金的有效净值",
        "519091": "批量接口缺该基金的有效净值",
        "519097": "批量接口缺该基金的有效净值",
        "519100": "批量接口缺该基金的有效净值",
        "519116": "批量接口缺该基金的有效净值",
        "519120": "批量接口缺该基金的有效净值",
        "519133": "批量接口缺该基金的有效净值",
        "519150": "批量接口缺该基金的有效净值",
        "519162": "批量接口缺该基金的有效净值",
        "519181": "批量接口缺该基金的有效净值",
        "519185": "批量接口缺该基金的有效净值",
        "519191": "批量接口缺该基金的有效净值",
        "519195": "批量接口缺该基金的有效净值",
        "519196": "批量接口缺该基金的有效净值",
        "519198": "批量接口缺该基金的有效净值",
        "519212": "批量接口缺该基金的有效净值",
        "519644": "批量接口缺该基金的有效净值",
        "519655": "批量接口缺该基金的有效净值",
        "519668": "批量接口缺该基金的有效净值",
        "519669": "批量接口缺该基金的有效净值",
        "519670": "批量接口缺该基金的有效净值",
        "519671": "批量接口缺该基金的有效净值",
        "519672": "批量接口缺该基金的有效净值",
        "519674": "批量接口缺该基金的有效净值",
        "519677": "批量接口缺该基金的有效净值",
        "519679": "批量接口缺该基金的有效净值",
        "519680": "批量接口缺该基金的有效净值",
        "519688": "批量接口缺该基金的有效净值",
        "519690": "批量接口缺该基金的有效净值",
        "519692": "批量接口缺该基金的有效净值",
        "519696": "批量接口缺该基金的有效净值",
        "519697": "批量接口缺该基金的有效净值",
        "519698": "批量接口缺该基金的有效净值",
        "519700": "批量接口缺该基金的有效净值",
        "519702": "批量接口缺该基金的有效净值",
        "519704": "批量接口缺该基金的有效净值",
        "519712": "批量接口缺该基金的有效净值",
        "519714": "批量接口缺该基金的有效净值",
        "519726": "批量接口缺该基金的有效净值",
        "519727": "批量接口缺该基金的有效净值",
        "519736": "批量接口缺该基金的有效净值",
        "519756": "批量接口缺该基金的有效净值",
        "519766": "批量接口缺该基金的有效净值",
        "519772": "批量接口缺该基金的有效净值",
        "519773": "批量接口缺该基金的有效净值",
        "519778": "批量接口缺该基金的有效净值",
        "519908": "批量接口缺该基金的有效净值",
        "519909": "批量接口缺该基金的有效净值",
        "519918": "批量接口缺该基金的有效净值",
        "519929": "批量接口缺该基金的有效净值",
        "519935": "批量接口缺该基金的有效净值",
        "519975": "批量接口缺该基金的有效净值",
        "519979": "批量接口缺该基金的有效净值",
        "519981": "批量接口缺该基金的有效净值",
        "519995": "批量接口缺该基金的有效净值",
        "519997": "批量接口缺该基金的有效净值",
        "520500": "批量接口缺该基金的有效净值",
        "520520": "批量接口缺该基金的有效净值",
        "520570": "批量接口缺该基金的有效净值",
        "520580": "批量接口缺该基金的有效净值",
        "520590": "批量接口缺该基金的有效净值",
        "520830": "批量接口缺该基金的有效净值",
        "520870": "批量接口缺该基金的有效净值",
        "520920": "批量接口缺该基金的有效净值",
        "530001": "批量接口缺该基金的有效净值",
        "530003": "批量接口缺该基金的有效净值",
        "530006": "批量接口缺该基金的有效净值",
        "530008": "批量接口缺该基金的有效净值",
        "530011": "批量接口缺该基金的有效净值",
        "530012": "批量接口缺该基金的有效净值",
        "530017": "批量接口缺该基金的有效净值",
        "530020": "批量接口缺该基金的有效净值",
        "539001": "批量接口缺该基金的有效净值",
        "539002": "批量接口缺该基金的有效净值",
        "539003": "批量接口缺该基金的有效净值",
        "540006": "批量接口缺该基金的有效净值",
        "540007": "批量接口缺该基金的有效净值",
        "540010": "批量接口缺该基金的有效净值",
        "540012": "批量接口缺该基金的有效净值",
        "550002": "批量接口缺该基金的有效净值",
        "550009": "批量接口缺该基金的有效净值",
        "550015": "批量接口缺该基金的有效净值",
        "561170": "批量接口缺该基金的有效净值",
        "561360": "批量接口缺该基金的有效净值",
        "561980": "批量接口缺该基金的有效净值",
        "562360": "批量接口缺该基金的有效净值",
        "562510": "批量接口缺该基金的有效净值",
        "562660": "批量接口缺该基金的有效净值",
        "563010": "批量接口缺该基金的有效净值",
        "563300": "批量接口缺该基金的有效净值",
        "570001": "批量接口缺该基金的有效净值",
        "570008": "批量接口缺该基金的有效净值",
        "580001": "批量接口缺该基金的有效净值",
        "580008": "批量接口缺该基金的有效净值",
        "580009": "批量接口缺该基金的有效净值",
        "588020": "批量接口缺该基金的有效净值",
        "588030": "批量接口缺该基金的有效净值",
        "588100": "批量接口缺该基金的有效净值",
        "588110": "批量接口缺该基金的有效净值",
        "588120": "批量接口缺该基金的有效净值",
        "588190": "批量接口缺该基金的有效净值",
        "588200": "批量接口缺该基金的有效净值",
        "588220": "批量接口缺该基金的有效净值",
        "588260": "批量接口缺该基金的有效净值",
        "588290": "批量接口缺该基金的有效净值",
        "588460": "批量接口缺该基金的有效净值",
        "590003": "批量接口缺该基金的有效净值",
        "590006": "批量接口缺该基金的有效净值",
        "590009": "批量接口缺该基金的有效净值",
        "610008": "批量接口缺该基金的有效净值",
        "630002": "批量接口缺该基金的有效净值",
        "630007": "批量接口缺该基金的有效净值",
        "630008": "批量接口缺该基金的有效净值",
        "630009": "批量接口缺该基金的有效净值",
        "630010": "批量接口缺该基金的有效净值",
        "630011": "批量接口缺该基金的有效净值",
        "630015": "批量接口缺该基金的有效净值",
        "630016": "批量接口缺该基金的有效净值",
        "660001": "批量接口缺该基金的有效净值",
        "660003": "批量接口缺该基金的有效净值",
        "660004": "批量接口缺该基金的有效净值",
        "660005": "批量接口缺该基金的有效净值",
        "660012": "批量接口缺该基金的有效净值",
        "660015": "批量接口缺该基金的有效净值",
        "671030": "批量接口缺该基金的有效净值",
        "673010": "批量接口缺该基金的有效净值",
        "673060": "批量接口缺该基金的有效净值",
        "673100": "批量接口缺该基金的有效净值",
        "673110": "批量接口缺该基金的有效净值",
        "673141": "批量接口缺该基金的有效净值",
        "675011": "批量接口缺该基金的有效净值",
        "690001": "批量接口缺该基金的有效净值",
        "690002": "批量接口缺该基金的有效净值",
        "690005": "批量接口缺该基金的有效净值",
        "690007": "批量接口缺该基金的有效净值",
        "690011": "批量接口缺该基金的有效净值",
        "700003": "批量接口缺该基金的有效净值",
        "700005": "批量接口缺该基金的有效净值",
        "720001": "批量接口缺该基金的有效净值",
        "720003": "批量接口缺该基金的有效净值",
        "750001": "批量接口缺该基金的有效净值",
        "750002": "批量接口缺该基金的有效净值",
        "952004": "批量接口缺该基金的有效净值"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2027-01-01T01:27:22+00:00",
        "mode": "online",
        "records": 1,
        "requested": 1690,
        "failures": {
          "501099": "批量净值证券身份不符：501099",
          "000001": "批量接口缺该基金的有效净值",
          "000006": "批量接口缺该基金的有效净值",
          "000011": "批量接口缺该基金的有效净值",
          "000014": "批量接口缺该基金的有效净值",
          "000020": "批量接口缺该基金的有效净值",
          "000021": "批量接口缺该基金的有效净值",
          "000029": "批量接口缺该基金的有效净值",
          "000039": "批量接口缺该基金的有效净值",
          "000047": "批量接口缺该基金的有效净值",
          "000061": "批量接口缺该基金的有效净值",
          "000071": "批量接口缺该基金的有效净值",
          "000082": "批量接口缺该基金的有效净值",
          "000083": "批量接口缺该基金的有效净值",
          "000107": "批量接口缺该基金的有效净值",
          "000118": "批量接口缺该基金的有效净值",
          "000122": "批量接口缺该基金的有效净值",
          "000124": "批量接口缺该基金的有效净值",
          "000127": "批量接口缺该基金的有效净值",
          "000130": "批量接口缺该基金的有效净值",
          "000136": "批量接口缺该基金的有效净值",
          "000143": "批量接口缺该基金的有效净值",
          "000165": "批量接口缺该基金的有效净值",
          "000171": "批量接口缺该基金的有效净值",
          "000172": "批量接口缺该基金的有效净值",
          "000173": "批量接口缺该基金的有效净值",
          "000179": "批量接口缺该基金的有效净值",
          "000184": "批量接口缺该基金的有效净值",
          "000189": "批量接口缺该基金的有效净值",
          "000199": "批量接口缺该基金的有效净值",
          "000219": "批量接口缺该基金的有效净值",
          "000220": "批量接口缺该基金的有效净值",
          "000242": "批量接口缺该基金的有效净值",
          "000254": "批量接口缺该基金的有效净值",
          "000259": "批量接口缺该基金的有效净值",
          "000263": "批量接口缺该基金的有效净值",
          "000270": "批量接口缺该基金的有效净值",
          "000279": "批量接口缺该基金的有效净值",
          "000294": "批量接口缺该基金的有效净值",
          "000308": "批量接口缺该基金的有效净值",
          "000311": "批量接口缺该基金的有效净值",
          "000312": "批量接口缺该基金的有效净值",
          "000327": "批量接口缺该基金的有效净值",
          "000336": "批量接口缺该基金的有效净值",
          "000339": "批量接口缺该基金的有效净值",
          "000354": "批量接口缺该基金的有效净值",
          "000362": "批量接口缺该基金的有效净值",
          "000368": "批量接口缺该基金的有效净值",
          "000369": "批量接口缺该基金的有效净值",
          "000385": "批量接口缺该基金的有效净值",
          "000390": "批量接口缺该基金的有效净值",
          "000404": "批量接口缺该基金的有效净值",
          "000406": "批量接口缺该基金的有效净值",
          "000408": "批量接口缺该基金的有效净值",
          "000409": "批量接口缺该基金的有效净值",
          "000411": "批量接口缺该基金的有效净值",
          "000418": "批量接口缺该基金的有效净值",
          "000431": "批量接口缺该基金的有效净值",
          "000436": "批量接口缺该基金的有效净值",
          "000452": "批量接口缺该基金的有效净值",
          "000457": "批量接口缺该基金的有效净值",
          "000462": "批量接口缺该基金的有效净值",
          "000471": "批量接口缺该基金的有效净值",
          "000478": "批量接口缺该基金的有效净值",
          "000480": "批量接口缺该基金的有效净值",
          "000512": "批量接口缺该基金的有效净值",
          "000513": "批量接口缺该基金的有效净值",
          "000520": "批量接口缺该基金的有效净值",
          "000523": "批量接口缺该基金的有效净值",
          "000524": "批量接口缺该基金的有效净值",
          "000527": "批量接口缺该基金的有效净值",
          "000531": "批量接口缺该基金的有效净值",
          "000532": "批量接口缺该基金的有效净值",
          "000534": "批量接口缺该基金的有效净值",
          "000535": "批量接口缺该基金的有效净值",
          "000541": "批量接口缺该基金的有效净值",
          "000547": "批量接口缺该基金的有效净值",
          "000566": "批量接口缺该基金的有效净值",
          "000573": "批量接口缺该基金的有效净值",
          "000574": "批量接口缺该基金的有效净值",
          "000577": "批量接口缺该基金的有效净值",
          "000584": "批量接口缺该基金的有效净值",
          "000586": "批量接口缺该基金的有效净值",
          "000592": "批量接口缺该基金的有效净值",
          "000594": "批量接口缺该基金的有效净值",
          "000595": "批量接口缺该基金的有效净值",
          "000598": "批量接口缺该基金的有效净值",
          "000601": "批量接口缺该基金的有效净值",
          "000603": "批量接口缺该基金的有效净值",
          "000609": "批量接口缺该基金的有效净值",
          "000612": "批量接口缺该基金的有效净值",
          "000614": "批量接口缺该基金的有效净值",
          "000628": "批量接口缺该基金的有效净值",
          "000634": "批量接口缺该基金的有效净值",
          "000652": "批量接口缺该基金的有效净值",
          "000656": "批量接口缺该基金的有效净值",
          "000663": "批量接口缺该基金的有效净值",
          "000668": "批量接口缺该基金的有效净值",
          "000688": "批量接口缺该基金的有效净值",
          "000689": "批量接口缺该基金的有效净值",
          "000697": "批量接口缺该基金的有效净值",
          "000711": "批量接口缺该基金的有效净值",
          "000714": "批量接口缺该基金的有效净值",
          "000717": "批量接口缺该基金的有效净值",
          "000727": "批量接口缺该基金的有效净值",
          "000729": "批量接口缺该基金的有效净值",
          "000739": "批量接口缺该基金的有效净值",
          "000742": "批量接口缺该基金的有效净值",
          "000751": "批量接口缺该基金的有效净值",
          "000756": "批量接口缺该基金的有效净值",
          "000778": "批量接口缺该基金的有效净值",
          "000803": "批量接口缺该基金的有效净值",
          "000805": "批量接口缺该基金的有效净值",
          "000823": "批量接口缺该基金的有效净值",
          "000824": "批量接口缺该基金的有效净值",
          "000828": "批量接口缺该基金的有效净值",
          "000831": "批量接口缺该基金的有效净值",
          "000834": "批量接口缺该基金的有效净值",
          "000835": "批量接口缺该基金的有效净值",
          "000849": "批量接口缺该基金的有效净值",
          "000866": "批量接口缺该基金的有效净值",
          "000877": "批量接口缺该基金的有效净值",
          "000916": "批量接口缺该基金的有效净值",
          "000924": "批量接口缺该基金的有效净值",
          "000925": "批量接口缺该基金的有效净值",
          "000928": "批量接口缺该基金的有效净值",
          "000934": "批量接口缺该基金的有效净值",
          "000939": "批量接口缺该基金的有效净值",
          "000940": "批量接口缺该基金的有效净值",
          "000960": "批量接口缺该基金的有效净值",
          "000961": "批量接口缺该基金的有效净值",
          "000963": "批量接口缺该基金的有效净值",
          "000965": "批量接口缺该基金的有效净值",
          "000967": "批量接口缺该基金的有效净值",
          "000969": "批量接口缺该基金的有效净值",
          "000970": "批量接口缺该基金的有效净值",
          "000973": "批量接口缺该基金的有效净值",
          "000977": "批量接口缺该基金的有效净值",
          "000979": "批量接口缺该基金的有效净值",
          "000991": "批量接口缺该基金的有效净值",
          "000993": "批量接口缺该基金的有效净值",
          "001001": "批量接口缺该基金的有效净值",
          "001003": "批量接口缺该基金的有效净值",
          "001008": "批量接口缺该基金的有效净值",
          "001009": "批量接口缺该基金的有效净值",
          "001015": "批量接口缺该基金的有效净值",
          "001018": "批量接口缺该基金的有效净值",
          "001028": "批量接口缺该基金的有效净值",
          "001036": "批量接口缺该基金的有效净值",
          "001039": "批量接口缺该基金的有效净值",
          "001043": "批量接口缺该基金的有效净值",
          "001044": "批量接口缺该基金的有效净值",
          "001048": "批量接口缺该基金的有效净值",
          "001050": "批量接口缺该基金的有效净值",
          "001053": "批量接口缺该基金的有效净值",
          "001060": "批量接口缺该基金的有效净值",
          "001070": "批量接口缺该基金的有效净值",
          "001071": "批量接口缺该基金的有效净值",
          "001072": "批量接口缺该基金的有效净值",
          "001074": "批量接口缺该基金的有效净值",
          "001076": "批量接口缺该基金的有效净值",
          "001092": "批量接口缺该基金的有效净值",
          "001103": "批量接口缺该基金的有效净值",
          "001105": "批量接口缺该基金的有效净值",
          "001112": "批量接口缺该基金的有效净值",
          "001117": "批量接口缺该基金的有效净值",
          "001125": "批量接口缺该基金的有效净值",
          "001126": "批量接口缺该基金的有效净值",
          "001144": "批量接口缺该基金的有效净值",
          "001156": "批量接口缺该基金的有效净值",
          "001158": "批量接口缺该基金的有效净值",
          "001163": "批量接口缺该基金的有效净值",
          "001167": "批量接口缺该基金的有效净值",
          "001170": "批量接口缺该基金的有效净值",
          "001171": "批量接口缺该基金的有效净值",
          "001173": "批量接口缺该基金的有效净值",
          "001181": "批量接口缺该基金的有效净值",
          "001182": "批量接口缺该基金的有效净值",
          "001184": "批量接口缺该基金的有效净值",
          "001186": "批量接口缺该基金的有效净值",
          "001188": "批量接口缺该基金的有效净值",
          "001194": "批量接口缺该基金的有效净值",
          "001198": "批量接口缺该基金的有效净值",
          "001208": "批量接口缺该基金的有效净值",
          "001215": "批量接口缺该基金的有效净值",
          "001216": "批量接口缺该基金的有效净值",
          "001222": "批量接口缺该基金的有效净值",
          "001224": "批量接口缺该基金的有效净值",
          "001227": "批量接口缺该基金的有效净值",
          "001236": "批量接口缺该基金的有效净值",
          "001244": "批量接口缺该基金的有效净值",
          "001256": "批量接口缺该基金的有效净值",
          "001257": "批量接口缺该基金的有效净值",
          "001272": "批量接口缺该基金的有效净值",
          "001279": "批量接口缺该基金的有效净值",
          "001287": "批量接口缺该基金的有效净值",
          "001298": "批量接口缺该基金的有效净值",
          "001302": "批量接口缺该基金的有效净值",
          "001313": "批量接口缺该基金的有效净值",
          "001322": "批量接口缺该基金的有效净值",
          "001323": "批量接口缺该基金的有效净值",
          "001342": "批量接口缺该基金的有效净值",
          "001345": "批量接口缺该基金的有效净值",
          "001366": "批量接口缺该基金的有效净值",
          "001370": "批量接口缺该基金的有效净值",
          "001373": "批量接口缺该基金的有效净值",
          "001382": "批量接口缺该基金的有效净值",
          "001396": "批量接口缺该基金的有效净值",
          "001397": "批量接口缺该基金的有效净值",
          "001404": "批量接口缺该基金的有效净值",
          "001410": "批量接口缺该基金的有效净值",
          "001411": "批量接口缺该基金的有效净值",
          "001417": "批量接口缺该基金的有效净值",
          "001420": "批量接口缺该基金的有效净值",
          "001426": "批量接口缺该基金的有效净值",
          "001433": "批量接口缺该基金的有效净值",
          "001437": "批量接口缺该基金的有效净值",
          "001445": "批量接口缺该基金的有效净值",
          "001471": "批量接口缺该基金的有效净值",
          "001473": "批量接口缺该基金的有效净值",
          "001475": "批量接口缺该基金的有效净值",
          "001476": "批量接口缺该基金的有效净值",
          "001480": "批量接口缺该基金的有效净值",
          "001487": "批量接口缺该基金的有效净值",
          "001490": "批量接口缺该基金的有效净值",
          "001496": "批量接口缺该基金的有效净值",
          "001500": "批量接口缺该基金的有效净值",
          "001508": "批量接口缺该基金的有效净值",
          "001511": "批量接口缺该基金的有效净值",
          "001513": "批量接口缺该基金的有效净值",
          "001528": "批量接口缺该基金的有效净值",
          "001532": "批量接口缺该基金的有效净值",
          "001534": "批量接口缺该基金的有效净值",
          "001535": "批量接口缺该基金的有效净值",
          "001536": "批量接口缺该基金的有效净值",
          "001538": "批量接口缺该基金的有效净值",
          "001541": "批量接口缺该基金的有效净值",
          "001542": "批量接口缺该基金的有效净值",
          "001556": "批量接口缺该基金的有效净值",
          "001558": "批量接口缺该基金的有效净值",
          "001562": "批量接口缺该基金的有效净值",
          "001564": "批量接口缺该基金的有效净值",
          "001576": "批量接口缺该基金的有效净值",
          "001577": "批量接口缺该基金的有效净值",
          "001581": "批量接口缺该基金的有效净值",
          "001603": "批量接口缺该基金的有效净值",
          "001605": "批量接口缺该基金的有效净值",
          "001606": "批量接口缺该基金的有效净值",
          "001613": "批量接口缺该基金的有效净值",
          "001616": "批量接口缺该基金的有效净值",
          "001617": "批量接口缺该基金的有效净值",
          "001637": "批量接口缺该基金的有效净值",
          "001650": "批量接口缺该基金的有效净值",
          "001651": "批量接口缺该基金的有效净值",
          "001656": "批量接口缺该基金的有效净值",
          "001664": "批量接口缺该基金的有效净值",
          "001667": "批量接口缺该基金的有效净值",
          "001668": "批量接口缺该基金的有效净值",
          "001672": "批量接口缺该基金的有效净值",
          "001677": "批量接口缺该基金的有效净值",
          "001678": "批量接口缺该基金的有效净值",
          "001692": "批量接口缺该基金的有效净值",
          "001694": "批量接口缺该基金的有效净值",
          "001702": "批量接口缺该基金的有效净值",
          "001703": "批量接口缺该基金的有效净值",
          "001704": "批量接口缺该基金的有效净值",
          "001705": "批量接口缺该基金的有效净值",
          "001712": "批量接口缺该基金的有效净值",
          "001714": "批量接口缺该基金的有效净值",
          "001717": "批量接口缺该基金的有效净值",
          "001718": "批量接口缺该基金的有效净值",
          "001723": "批量接口缺该基金的有效净值",
          "001725": "批量接口缺该基金的有效净值",
          "001728": "批量接口缺该基金的有效净值",
          "001736": "批量接口缺该基金的有效净值",
          "001740": "批量接口缺该基金的有效净值",
          "001741": "批量接口缺该基金的有效净值",
          "001743": "批量接口缺该基金的有效净值",
          "001749": "批量接口缺该基金的有效净值",
          "001751": "批量接口缺该基金的有效净值",
          "001753": "批量接口缺该基金的有效净值",
          "001759": "批量接口缺该基金的有效净值",
          "001765": "批量接口缺该基金的有效净值",
          "001790": "批量接口缺该基金的有效净值",
          "001801": "批量接口缺该基金的有效净值",
          "001808": "批量接口缺该基金的有效净值",
          "001810": "批量接口缺该基金的有效净值",
          "001811": "批量接口缺该基金的有效净值",
          "001815": "批量接口缺该基金的有效净值",
          "001822": "批量接口缺该基金的有效净值",
          "001832": "批量接口缺该基金的有效净值",
          "001852": "批量接口缺该基金的有效净值",
          "001856": "批量接口缺该基金的有效净值",
          "001858": "批量接口缺该基金的有效净值",
          "001862": "批量接口缺该基金的有效净值",
          "001875": "批量接口缺该基金的有效净值",
          "001878": "批量接口缺该基金的有效净值",
          "001879": "批量接口缺该基金的有效净值",
          "001892": "批量接口缺该基金的有效净值",
          "001898": "批量接口缺该基金的有效净值",
          "001915": "批量接口缺该基金的有效净值",
          "001917": "批量接口缺该基金的有效净值",
          "001933": "批量接口缺该基金的有效净值",
          "001951": "批量接口缺该基金的有效净值",
          "001955": "批量接口缺该基金的有效净值",
          "001956": "批量接口缺该基金的有效净值",
          "001959": "批量接口缺该基金的有效净值",
          "001974": "批量接口缺该基金的有效净值",
          "001975": "批量接口缺该基金的有效净值",
          "001980": "批量接口缺该基金的有效净值",
          "001985": "批量接口缺该基金的有效净值",
          "001990": "批量接口缺该基金的有效净值",
          "002001": "批量接口缺该基金的有效净值",
          "002011": "批量接口缺该基金的有效净值",
          "002021": "批量接口缺该基金的有效净值",
          "002031": "批量接口缺该基金的有效净值",
          "002049": "批量接口缺该基金的有效净值",
          "002064": "批量接口缺该基金的有效净值",
          "002095": "批量接口缺该基金的有效净值",
          "002121": "批量接口缺该基金的有效净值",
          "002124": "批量接口缺该基金的有效净值",
          "002125": "批量接口缺该基金的有效净值",
          "002137": "批量接口缺该基金的有效净值",
          "002152": "批量接口缺该基金的有效净值",
          "002160": "批量接口缺该基金的有效净值",
          "002168": "批量接口缺该基金的有效净值",
          "002179": "批量接口缺该基金的有效净值",
          "002181": "批量接口缺该基金的有效净值",
          "002190": "批量接口缺该基金的有效净值",
          "002210": "批量接口缺该基金的有效净值",
          "002229": "批量接口缺该基金的有效净值",
          "002236": "批量接口缺该基金的有效净值",
          "002244": "批量接口缺该基金的有效净值",
          "002251": "批量接口缺该基金的有效净值",
          "002252": "批量接口缺该基金的有效净值",
          "002256": "批量接口缺该基金的有效净值",
          "002258": "批量接口缺该基金的有效净值",
          "002272": "批量接口缺该基金的有效净值",
          "002281": "批量接口缺该基金的有效净值",
          "002288": "批量接口缺该基金的有效净值",
          "002289": "批量接口缺该基金的有效净值",
          "002291": "批量接口缺该基金的有效净值",
          "002292": "批量接口缺该基金的有效净值",
          "002300": "批量接口缺该基金的有效净值",
          "002310": "批量接口缺该基金的有效净值",
          "002311": "批量接口缺该基金的有效净值",
          "002340": "批量接口缺该基金的有效净值",
          "002345": "批量接口缺该基金的有效净值",
          "002350": "批量接口缺该基金的有效净值",
          "002351": "批量接口缺该基金的有效净值",
          "002358": "批量接口缺该基金的有效净值",
          "002405": "批量接口缺该基金的有效净值",
          "002407": "批量接口缺该基金的有效净值",
          "002420": "批量接口缺该基金的有效净值",
          "002446": "批量接口缺该基金的有效净值",
          "002450": "批量接口缺该基金的有效净值",
          "002459": "批量接口缺该基金的有效净值",
          "002482": "批量接口缺该基金的有效净值",
          "002537": "批量接口缺该基金的有效净值",
          "002542": "批量接口缺该基金的有效净值",
          "002545": "批量接口缺该基金的有效净值",
          "002560": "批量接口缺该基金的有效净值",
          "002562": "批量接口缺该基金的有效净值",
          "002563": "批量接口缺该基金的有效净值",
          "002597": "批量接口缺该基金的有效净值",
          "002620": "批量接口缺该基金的有效净值",
          "002669": "批量接口缺该基金的有效净值",
          "002692": "批量接口缺该基金的有效净值",
          "002738": "批量接口缺该基金的有效净值",
          "002768": "批量接口缺该基金的有效净值",
          "002770": "批量接口缺该基金的有效净值",
          "002772": "批量接口缺该基金的有效净值",
          "002801": "批量接口缺该基金的有效净值",
          "002808": "批量接口缺该基金的有效净值",
          "002833": "批量接口缺该基金的有效净值",
          "002846": "批量接口缺该基金的有效净值",
          "002851": "批量接口缺该基金的有效净值",
          "002891": "批量接口缺该基金的有效净值",
          "002900": "批量接口缺该基金的有效净值",
          "002910": "批量接口缺该基金的有效净值",
          "002924": "批量接口缺该基金的有效净值",
          "002969": "批量接口缺该基金的有效净值",
          "002980": "批量接口缺该基金的有效净值",
          "003015": "批量接口缺该基金的有效净值",
          "003016": "批量接口缺该基金的有效净值",
          "003025": "批量接口缺该基金的有效净值",
          "003032": "批量接口缺该基金的有效净值",
          "003069": "批量接口缺该基金的有效净值",
          "003092": "批量接口缺该基金的有效净值",
          "003133": "批量接口缺该基金的有效净值",
          "003165": "批量接口缺该基金的有效净值",
          "003175": "批量接口缺该基金的有效净值",
          "003291": "批量接口缺该基金的有效净值",
          "003293": "批量接口缺该基金的有效净值",
          "003304": "批量接口缺该基金的有效净值",
          "003359": "批量接口缺该基金的有效净值",
          "003378": "批量接口缺该基金的有效净值",
          "003396": "批量接口缺该基金的有效净值",
          "003401": "批量接口缺该基金的有效净值",
          "003501": "批量接口缺该基金的有效净值",
          "003504": "批量接口缺该基金的有效净值",
          "003516": "批量接口缺该基金的有效净值",
          "003593": "批量接口缺该基金的有效净值",
          "003598": "批量接口缺该基金的有效净值",
          "003624": "批量接口缺该基金的有效净值",
          "003745": "批量接口缺该基金的有效净值",
          "003822": "批量接口缺该基金的有效净值",
          "003834": "批量接口缺该基金的有效净值",
          "003839": "批量接口缺该基金的有效净值",
          "003853": "批量接口缺该基金的有效净值",
          "003857": "批量接口缺该基金的有效净值",
          "003882": "批量接口缺该基金的有效净值",
          "003961": "批量接口缺该基金的有效净值",
          "003984": "批量接口缺该基金的有效净值",
          "003986": "批量接口缺该基金的有效净值",
          "004075": "批量接口缺该基金的有效净值",
          "004119": "批量接口缺该基金的有效净值",
          "004138": "批量接口缺该基金的有效净值",
          "004148": "批量接口缺该基金的有效净值",
          "004194": "批量接口缺该基金的有效净值",
          "004206": "批量接口缺该基金的有效净值",
          "004243": "批量接口缺该基金的有效净值",
          "004263": "批量接口缺该基金的有效净值",
          "004320": "批量接口缺该基金的有效净值",
          "004355": "批量接口缺该基金的有效净值",
          "004357": "批量接口缺该基金的有效净值",
          "004374": "批量接口缺该基金的有效净值",
          "004390": "批量接口缺该基金的有效净值",
          "004393": "批量接口缺该基金的有效净值",
          "004394": "批量接口缺该基金的有效净值",
          "004423": "批量接口缺该基金的有效净值",
          "004427": "批量接口缺该基金的有效净值",
          "004448": "批量接口缺该基金的有效净值",
          "004450": "批量接口缺该基金的有效净值",
          "004475": "批量接口缺该基金的有效净值",
          "004476": "批量接口缺该基金的有效净值",
          "004604": "批量接口缺该基金的有效净值",
          "004616": "批量接口缺该基金的有效净值",
          "004640": "批量接口缺该基金的有效净值",
          "004641": "批量接口缺该基金的有效净值",
          "004666": "批量接口缺该基金的有效净值",
          "004674": "批量接口缺该基金的有效净值",
          "004685": "批量接口缺该基金的有效净值",
          "004698": "批量接口缺该基金的有效净值",
          "004707": "批量接口缺该基金的有效净值",
          "004745": "批量接口缺该基金的有效净值",
          "004784": "批量接口缺该基金的有效净值",
          "004788": "批量接口缺该基金的有效净值",
          "004812": "批量接口缺该基金的有效净值",
          "004814": "批量接口缺该基金的有效净值",
          "004818": "批量接口缺该基金的有效净值",
          "004848": "批量接口缺该基金的有效净值",
          "004890": "批量接口缺该基金的有效净值",
          "004905": "批量接口缺该基金的有效净值",
          "004945": "批量接口缺该基金的有效净值",
          "004958": "批量接口缺该基金的有效净值",
          "004986": "批量接口缺该基金的有效净值",
          "005001": "批量接口缺该基金的有效净值",
          "005009": "批量接口缺该基金的有效净值",
          "005041": "批量接口缺该基金的有效净值",
          "005075": "批量接口缺该基金的有效净值",
          "005090": "批量接口缺该基金的有效净值",
          "005094": "批量接口缺该基金的有效净值",
          "005109": "批量接口缺该基金的有效净值",
          "005119": "批量接口缺该基金的有效净值",
          "005121": "批量接口缺该基金的有效净值",
          "005128": "批量接口缺该基金的有效净值",
          "005136": "批量接口缺该基金的有效净值",
          "005161": "批量接口缺该基金的有效净值",
          "005176": "批量接口缺该基金的有效净值",
          "005225": "批量接口缺该基金的有效净值",
          "005244": "批量接口缺该基金的有效净值",
          "005251": "批量接口缺该基金的有效净值",
          "005262": "批量接口缺该基金的有效净值",
          "005267": "批量接口缺该基金的有效净值",
          "005268": "批量接口缺该基金的有效净值",
          "005273": "批量接口缺该基金的有效净值",
          "005299": "批量接口缺该基金的有效净值",
          "005301": "批量接口缺该基金的有效净值",
          "005303": "批量接口缺该基金的有效净值",
          "005310": "批量接口缺该基金的有效净值",
          "005311": "批量接口缺该基金的有效净值",
          "005313": "批量接口缺该基金的有效净值",
          "005399": "批量接口缺该基金的有效净值",
          "005402": "批量接口缺该基金的有效净值",
          "005421": "批量接口缺该基金的有效净值",
          "005457": "批量接口缺该基金的有效净值",
          "005472": "批量接口缺该基金的有效净值",
          "005534": "批量接口缺该基金的有效净值",
          "005544": "批量接口缺该基金的有效净值",
          "005550": "批量接口缺该基金的有效净值",
          "005561": "批量接口缺该基金的有效净值",
          "005576": "批量接口缺该基金的有效净值",
          "005596": "批量接口缺该基金的有效净值",
          "005598": "批量接口缺该基金的有效净值",
          "005613": "批量接口缺该基金的有效净值",
          "005616": "批量接口缺该基金的有效净值",
          "005630": "批量接口缺该基金的有效净值",
          "005634": "批量接口缺该基金的有效净值",
          "005635": "批量接口缺该基金的有效净值",
          "005660": "批量接口缺该基金的有效净值",
          "005668": "批量接口缺该基金的有效净值",
          "005669": "批量接口缺该基金的有效净值",
          "005675": "批量接口缺该基金的有效净值",
          "005676": "批量接口缺该基金的有效净值",
          "005680": "批量接口缺该基金的有效净值",
          "005682": "批量接口缺该基金的有效净值",
          "005698": "批量接口缺该基金的有效净值",
          "005711": "批量接口缺该基金的有效净值",
          "005717": "批量接口缺该基金的有效净值",
          "005729": "批量接口缺该基金的有效净值",
          "005730": "批量接口缺该基金的有效净值",
          "005732": "批量接口缺该基金的有效净值",
          "005738": "批量接口缺该基金的有效净值",
          "005739": "批量接口缺该基金的有效净值",
          "005741": "批量接口缺该基金的有效净值",
          "005742": "批量接口缺该基金的有效净值",
          "005743": "批量接口缺该基金的有效净值",
          "005760": "批量接口缺该基金的有效净值",
          "005777": "批量接口缺该基金的有效净值",
          "005788": "批量接口缺该基金的有效净值",
          "005794": "批量接口缺该基金的有效净值",
          "005805": "批量接口缺该基金的有效净值",
          "005809": "批量接口缺该基金的有效净值",
          "005810": "批量接口缺该基金的有效净值",
          "005819": "批量接口缺该基金的有效净值",
          "005821": "批量接口缺该基金的有效净值",
          "005826": "批量接口缺该基金的有效净值",
          "005840": "批量接口缺该基金的有效净值",
          "005844": "批量接口缺该基金的有效净值",
          "005851": "批量接口缺该基金的有效净值",
          "005875": "批量接口缺该基金的有效净值",
          "005876": "批量接口缺该基金的有效净值",
          "005903": "批量接口缺该基金的有效净值",
          "005904": "批量接口缺该基金的有效净值",
          "005908": "批量接口缺该基金的有效净值",
          "005911": "批量接口缺该基金的有效净值",
          "005914": "批量接口缺该基金的有效净值",
          "005927": "批量接口缺该基金的有效净值",
          "005939": "批量接口缺该基金的有效净值",
          "005955": "批量接口缺该基金的有效净值",
          "005962": "批量接口缺该基金的有效净值",
          "005967": "批量接口缺该基金的有效净值",
          "005968": "批量接口缺该基金的有效净值",
          "005994": "批量接口缺该基金的有效净值",
          "006002": "批量接口缺该基金的有效净值",
          "006013": "批量接口缺该基金的有效净值",
          "006025": "批量接口缺该基金的有效净值",
          "006034": "批量接口缺该基金的有效净值",
          "006048": "批量接口缺该基金的有效净值",
          "006075": "批量接口缺该基金的有效净值",
          "006081": "批量接口缺该基金的有效净值",
          "006100": "批量接口缺该基金的有效净值",
          "006111": "批量接口缺该基金的有效净值",
          "006122": "批量接口缺该基金的有效净值",
          "006128": "批量接口缺该基金的有效净值",
          "006132": "批量接口缺该基金的有效净值",
          "006150": "批量接口缺该基金的有效净值",
          "006154": "批量接口缺该基金的有效净值",
          "006158": "批量接口缺该基金的有效净值",
          "006165": "批量接口缺该基金的有效净值",
          "006195": "批量接口缺该基金的有效净值",
          "006214": "批量接口缺该基金的有效净值",
          "006218": "批量接口缺该基金的有效净值",
          "006243": "批量接口缺该基金的有效净值",
          "006248": "批量接口缺该基金的有效净值",
          "006250": "批量接口缺该基金的有效净值",
          "006257": "批量接口缺该基金的有效净值",
          "006259": "批量接口缺该基金的有效净值",
          "006263": "批量接口缺该基金的有效净值",
          "006265": "批量接口缺该基金的有效净值",
          "006266": "批量接口缺该基金的有效净值",
          "006274": "批量接口缺该基金的有效净值",
          "006281": "批量接口缺该基金的有效净值",
          "006282": "批量接口缺该基金的有效净值",
          "006299": "批量接口缺该基金的有效净值",
          "006308": "批量接口缺该基金的有效净值",
          "006314": "批量接口缺该基金的有效净值",
          "006327": "批量接口缺该基金的有效净值",
          "006328": "批量接口缺该基金的有效净值",
          "006336": "批量接口缺该基金的有效净值",
          "006341": "批量接口缺该基金的有效净值",
          "006348": "批量接口缺该基金的有效净值",
          "006371": "批量接口缺该基金的有效净值",
          "006373": "批量接口缺该基金的有效净值",
          "006381": "批量接口缺该基金的有效净值",
          "006392": "批量接口缺该基金的有效净值",
          "006429": "批量接口缺该基金的有效净值",
          "006430": "批量接口缺该基金的有效净值",
          "006479": "批量接口缺该基金的有效净值",
          "006502": "批量接口缺该基金的有效净值",
          "006522": "批量接口缺该基金的有效净值",
          "006527": "批量接口缺该基金的有效净值",
          "006533": "批量接口缺该基金的有效净值",
          "006551": "批量接口缺该基金的有效净值",
          "006555": "批量接口缺该基金的有效净值",
          "006567": "批量接口缺该基金的有效净值",
          "006580": "批量接口缺该基金的有效净值",
          "006593": "批量接口缺该基金的有效净值",
          "006603": "批量接口缺该基金的有效净值",
          "006608": "批量接口缺该基金的有效净值",
          "006611": "批量接口缺该基金的有效净值",
          "006624": "批量接口缺该基金的有效净值",
          "006648": "批量接口缺该基金的有效净值",
          "006682": "批量接口缺该基金的有效净值",
          "006729": "批量接口缺该基金的有效净值",
          "006748": "批量接口缺该基金的有效净值",
          "006751": "批量接口缺该基金的有效净值",
          "006769": "批量接口缺该基金的有效净值",
          "006796": "批量接口缺该基金的有效净值",
          "006809": "批量接口缺该基金的有效净值",
          "006868": "批量接口缺该基金的有效净值",
          "006879": "批量接口缺该基金的有效净值",
          "006881": "批量接口缺该基金的有效净值",
          "006887": "批量接口缺该基金的有效净值",
          "006904": "批量接口缺该基金的有效净值",
          "006909": "批量接口缺该基金的有效净值",
          "006921": "批量接口缺该基金的有效净值",
          "006976": "批量接口缺该基金的有效净值",
          "007028": "批量接口缺该基金的有效净值",
          "007044": "批量接口缺该基金的有效净值",
          "007119": "批量接口缺该基金的有效净值",
          "007126": "批量接口缺该基金的有效净值",
          "007137": "批量接口缺该基金的有效净值",
          "007139": "批量接口缺该基金的有效净值",
          "007146": "批量接口缺该基金的有效净值",
          "007271": "批量接口缺该基金的有效净值",
          "007275": "批量接口缺该基金的有效净值",
          "007280": "批量接口缺该基金的有效净值",
          "007300": "批量接口缺该基金的有效净值",
          "007305": "批量接口缺该基金的有效净值",
          "007340": "批量接口缺该基金的有效净值",
          "007343": "批量接口缺该基金的有效净值",
          "007345": "批量接口缺该基金的有效净值",
          "007346": "批量接口缺该基金的有效净值",
          "007349": "批量接口缺该基金的有效净值",
          "007353": "批量接口缺该基金的有效净值",
          "007355": "批量接口缺该基金的有效净值",
          "007431": "批量接口缺该基金的有效净值",
          "007449": "批量接口缺该基金的有效净值",
          "007460": "批量接口缺该基金的有效净值",
          "007466": "批量接口缺该基金的有效净值",
          "007470": "批量接口缺该基金的有效净值",
          "007474": "批量接口缺该基金的有效净值",
          "007484": "批量接口缺该基金的有效净值",
          "007490": "批量接口缺该基金的有效净值",
          "007497": "批量接口缺该基金的有效净值",
          "007549": "批量接口缺该基金的有效净值",
          "007593": "批量接口缺该基金的有效净值",
          "007639": "批量接口缺该基金的有效净值",
          "007664": "批量接口缺该基金的有效净值",
          "007685": "批量接口缺该基金的有效净值",
          "007721": "批量接口缺该基金的有效净值",
          "007737": "批量接口缺该基金的有效净值",
          "007751": "批量接口缺该基金的有效净值",
          "007777": "批量接口缺该基金的有效净值",
          "007817": "批量接口缺该基金的有效净值",
          "007844": "批量接口缺该基金的有效净值",
          "007872": "批量接口缺该基金的有效净值",
          "007873": "批量接口缺该基金的有效净值",
          "007937": "批量接口缺该基金的有效净值",
          "008009": "批量接口缺该基金的有效净值",
          "008253": "批量接口缺该基金的有效净值",
          "008326": "批量接口缺该基金的有效净值",
          "008401": "批量接口缺该基金的有效净值",
          "008528": "批量接口缺该基金的有效净值",
          "008657": "批量接口缺该基金的有效净值",
          "008706": "批量接口缺该基金的有效净值",
          "008971": "批量接口缺该基金的有效净值",
          "008980": "批量接口缺该基金的有效净值",
          "008988": "批量接口缺该基金的有效净值",
          "009008": "批量接口缺该基金的有效净值",
          "009049": "批量接口缺该基金的有效净值",
          "009062": "批量接口缺该基金的有效净值",
          "009108": "批量接口缺该基金的有效净值",
          "009189": "批量接口缺该基金的有效净值",
          "009225": "批量接口缺该基金的有效净值",
          "009226": "批量接口缺该基金的有效净值",
          "009644": "批量接口缺该基金的有效净值",
          "009707": "批量接口缺该基金的有效净值",
          "009891": "批量接口缺该基金的有效净值",
          "009931": "批量接口缺该基金的有效净值",
          "009975": "批量接口缺该基金的有效净值",
          "010115": "批量接口缺该基金的有效净值",
          "010391": "批量接口缺该基金的有效净值",
          "010761": "批量接口缺该基金的有效净值",
          "010789": "批量接口缺该基金的有效净值",
          "011144": "批量接口缺该基金的有效净值",
          "011369": "批量接口缺该基金的有效净值",
          "011891": "批量接口缺该基金的有效净值",
          "012348": "批量接口缺该基金的有效净值",
          "012349": "批量接口缺该基金的有效净值",
          "012570": "批量接口缺该基金的有效净值",
          "012571": "批量接口缺该基金的有效净值",
          "012752": "批量接口缺该基金的有效净值",
          "012804": "批量接口缺该基金的有效净值",
          "012805": "批量接口缺该基金的有效净值",
          "012860": "批量接口缺该基金的有效净值",
          "012864": "批量接口缺该基金的有效净值",
          "012866": "批量接口缺该基金的有效净值",
          "012868": "批量接口缺该基金的有效净值",
          "012870": "批量接口缺该基金的有效净值",
          "012920": "批量接口缺该基金的有效净值",
          "012979": "批量接口缺该基金的有效净值",
          "012980": "批量接口缺该基金的有效净值",
          "013107": "批量接口缺该基金的有效净值",
          "013127": "批量接口缺该基金的有效净值",
          "013128": "批量接口缺该基金的有效净值",
          "013171": "批量接口缺该基金的有效净值",
          "013172": "批量接口缺该基金的有效净值",
          "013238": "批量接口缺该基金的有效净值",
          "013308": "批量接口缺该基金的有效净值",
          "013309": "批量接口缺该基金的有效净值",
          "013369": "批量接口缺该基金的有效净值",
          "013402": "批量接口缺该基金的有效净值",
          "013403": "批量接口缺该基金的有效净值",
          "013721": "批量接口缺该基金的有效净值",
          "013840": "批量接口缺该基金的有效净值",
          "013945": "批量接口缺该基金的有效净值",
          "014023": "批量接口缺该基金的有效净值",
          "014191": "批量接口缺该基金的有效净值",
          "014341": "批量接口缺该基金的有效净值",
          "014424": "批量接口缺该基金的有效净值",
          "014425": "批量接口缺该基金的有效净值",
          "014438": "批量接口缺该基金的有效净值",
          "014439": "批量接口缺该基金的有效净值",
          "014611": "批量接口缺该基金的有效净值",
          "014727": "批量接口缺该基金的有效净值",
          "014736": "批量接口缺该基金的有效净值",
          "014807": "批量接口缺该基金的有效净值",
          "014854": "批量接口缺该基金的有效净值",
          "014915": "批量接口缺该基金的有效净值",
          "014978": "批量接口缺该基金的有效净值",
          "014982": "批量接口缺该基金的有效净值",
          "015016": "批量接口缺该基金的有效净值",
          "015096": "批量接口缺该基金的有效净值",
          "015282": "批量接口缺该基金的有效净值",
          "015283": "批量接口缺该基金的有效净值",
          "015299": "批量接口缺该基金的有效净值",
          "015300": "批量接口缺该基金的有效净值",
          "015310": "批量接口缺该基金的有效净值",
          "015311": "批量接口缺该基金的有效净值",
          "015368": "批量接口缺该基金的有效净值",
          "015546": "批量接口缺该基金的有效净值",
          "015967": "批量接口缺该基金的有效净值",
          "016055": "批量接口缺该基金的有效净值",
          "016057": "批量接口缺该基金的有效净值",
          "016157": "批量接口缺该基金的有效净值",
          "016237": "批量接口缺该基金的有效净值",
          "016278": "批量接口缺该基金的有效净值",
          "016280": "批量接口缺该基金的有效净值",
          "016370": "批量接口缺该基金的有效净值",
          "016372": "批量接口缺该基金的有效净值",
          "016452": "批量接口缺该基金的有效净值",
          "016453": "批量接口缺该基金的有效净值",
          "016470": "批量接口缺该基金的有效净值",
          "016485": "批量接口缺该基金的有效净值",
          "016500": "批量接口缺该基金的有效净值",
          "016507": "批量接口缺该基金的有效净值",
          "016532": "批量接口缺该基金的有效净值",
          "016533": "批量接口缺该基金的有效净值",
          "016558": "批量接口缺该基金的有效净值",
          "016664": "批量接口缺该基金的有效净值",
          "016668": "批量接口缺该基金的有效净值",
          "016701": "批量接口缺该基金的有效净值",
          "016729": "批量接口缺该基金的有效净值",
          "016970": "批量接口缺该基金的有效净值",
          "016971": "批量接口缺该基金的有效净值",
          "017028": "批量接口缺该基金的有效净值",
          "017030": "批量接口缺该基金的有效净值",
          "017075": "批量接口缺该基金的有效净值",
          "017086": "批量接口缺该基金的有效净值",
          "017091": "批量接口缺该基金的有效净值",
          "017093": "批量接口缺该基金的有效净值",
          "017102": "批量接口缺该基金的有效净值",
          "017192": "批量接口缺该基金的有效净值",
          "017436": "批量接口缺该基金的有效净值",
          "017469": "批量接口缺该基金的有效净值",
          "017488": "批量接口缺该基金的有效净值",
          "017490": "批量接口缺该基金的有效净值",
          "017559": "批量接口缺该基金的有效净值",
          "017573": "批量接口缺该基金的有效净值",
          "017639": "批量接口缺该基金的有效净值",
          "017641": "批量接口缺该基金的有效净值",
          "017644": "批量接口缺该基金的有效净值",
          "017723": "批量接口缺该基金的有效净值",
          "017730": "批量接口缺该基金的有效净值",
          "017737": "批量接口缺该基金的有效净值",
          "017744": "批量接口缺该基金的有效净值",
          "017746": "批量接口缺该基金的有效净值",
          "017794": "批量接口缺该基金的有效净值",
          "017801": "批量接口缺该基金的有效净值",
          "017828": "批量接口缺该基金的有效净值",
          "017894": "批量接口缺该基金的有效净值",
          "017895": "批量接口缺该基金的有效净值",
          "017960": "批量接口缺该基金的有效净值",
          "018000": "批量接口缺该基金的有效净值",
          "018043": "批量接口缺该基金的有效净值",
          "018044": "批量接口缺该基金的有效净值",
          "018064": "批量接口缺该基金的有效净值",
          "018065": "批量接口缺该基金的有效净值",
          "018078": "批量接口缺该基金的有效净值",
          "018079": "批量接口缺该基金的有效净值",
          "018122": "批量接口缺该基金的有效净值",
          "018124": "批量接口缺该基金的有效净值",
          "018167": "批量接口缺该基金的有效净值",
          "018177": "批量接口缺该基金的有效净值",
          "018194": "批量接口缺该基金的有效净值",
          "018200": "批量接口缺该基金的有效净值",
          "018201": "批量接口缺该基金的有效净值",
          "018287": "批量接口缺该基金的有效净值",
          "018294": "批量接口缺该基金的有效净值",
          "018300": "批量接口缺该基金的有效净值",
          "018325": "批量接口缺该基金的有效净值",
          "018411": "批量接口缺该基金的有效净值",
          "018432": "批量接口缺该基金的有效净值",
          "018433": "批量接口缺该基金的有效净值",
          "018442": "批量接口缺该基金的有效净值",
          "018475": "批量接口缺该基金的有效净值",
          "018476": "批量接口缺该基金的有效净值",
          "018504": "批量接口缺该基金的有效净值",
          "018523": "批量接口缺该基金的有效净值",
          "018524": "批量接口缺该基金的有效净值",
          "018577": "批量接口缺该基金的有效净值",
          "018578": "批量接口缺该基金的有效净值",
          "018611": "批量接口缺该基金的有效净值",
          "018738": "批量接口缺该基金的有效净值",
          "018851": "批量接口缺该基金的有效净值",
          "018853": "批量接口缺该基金的有效净值",
          "018868": "批量接口缺该基金的有效净值",
          "018876": "批量接口缺该基金的有效净值",
          "018966": "批量接口缺该基金的有效净值",
          "018967": "批量接口缺该基金的有效净值",
          "018993": "批量接口缺该基金的有效净值",
          "019071": "批量接口缺该基金的有效净值",
          "019102": "批量接口缺该基金的有效净值",
          "019103": "批量接口缺该基金的有效净值",
          "019118": "批量接口缺该基金的有效净值",
          "019172": "批量接口缺该基金的有效净值",
          "019173": "批量接口缺该基金的有效净值",
          "019228": "批量接口缺该基金的有效净值",
          "019305": "批量接口缺该基金的有效净值",
          "019441": "批量接口缺该基金的有效净值",
          "019442": "批量接口缺该基金的有效净值",
          "019454": "批量接口缺该基金的有效净值",
          "019455": "批量接口缺该基金的有效净值",
          "019495": "批量接口缺该基金的有效净值",
          "019524": "批量接口缺该基金的有效净值",
          "019525": "批量接口缺该基金的有效净值",
          "019547": "批量接口缺该基金的有效净值",
          "019548": "批量接口缺该基金的有效净值",
          "019670": "批量接口缺该基金的有效净值",
          "019671": "批量接口缺该基金的有效净值",
          "019710": "批量接口缺该基金的有效净值",
          "019736": "批量接口缺该基金的有效净值",
          "019737": "批量接口缺该基金的有效净值",
          "019936": "批量接口缺该基金的有效净值",
          "019937": "批量接口缺该基金的有效净值",
          "020003": "批量接口缺该基金的有效净值",
          "020005": "批量接口缺该基金的有效净值",
          "020009": "批量接口缺该基金的有效净值",
          "020010": "批量接口缺该基金的有效净值",
          "020015": "批量接口缺该基金的有效净值",
          "020018": "批量接口缺该基金的有效净值",
          "020023": "批量接口缺该基金的有效净值",
          "020515": "批量接口缺该基金的有效净值",
          "020516": "批量接口缺该基金的有效净值",
          "020621": "批量接口缺该基金的有效净值",
          "020622": "批量接口缺该基金的有效净值",
          "020634": "批量接口缺该基金的有效净值",
          "020635": "批量接口缺该基金的有效净值",
          "020712": "批量接口缺该基金的有效净值",
          "020713": "批量接口缺该基金的有效净值",
          "020743": "批量接口缺该基金的有效净值",
          "020744": "批量接口缺该基金的有效净值",
          "020988": "批量接口缺该基金的有效净值",
          "020989": "批量接口缺该基金的有效净值",
          "021000": "批量接口缺该基金的有效净值",
          "021044": "批量接口缺该基金的有效净值",
          "021045": "批量接口缺该基金的有效净值",
          "021053": "批量接口缺该基金的有效净值",
          "021189": "批量接口缺该基金的有效净值",
          "021190": "批量接口缺该基金的有效净值",
          "021539": "批量接口缺该基金的有效净值",
          "021540": "批量接口缺该基金的有效净值",
          "021583": "批量接口缺该基金的有效净值",
          "021584": "批量接口缺该基金的有效净值",
          "021633": "批量接口缺该基金的有效净值",
          "021634": "批量接口缺该基金的有效净值",
          "021658": "批量接口缺该基金的有效净值",
          "021659": "批量接口缺该基金的有效净值",
          "021773": "批量接口缺该基金的有效净值",
          "021778": "批量接口缺该基金的有效净值",
          "021838": "批量接口缺该基金的有效净值",
          "022005": "批量接口缺该基金的有效净值",
          "022121": "批量接口缺该基金的有效净值",
          "022122": "批量接口缺该基金的有效净值",
          "022325": "批量接口缺该基金的有效净值",
          "022326": "批量接口缺该基金的有效净值",
          "022525": "批量接口缺该基金的有效净值",
          "022647": "批量接口缺该基金的有效净值",
          "022664": "批量接口缺该基金的有效净值",
          "022680": "批量接口缺该基金的有效净值",
          "022681": "批量接口缺该基金的有效净值",
          "023034": "批量接口缺该基金的有效净值",
          "023035": "批量接口缺该基金的有效净值",
          "023073": "批量接口缺该基金的有效净值",
          "023074": "批量接口缺该基金的有效净值",
          "023242": "批量接口缺该基金的有效净值",
          "023243": "批量接口缺该基金的有效净值",
          "023373": "批量接口缺该基金的有效净值",
          "023422": "批量接口缺该基金的有效净值",
          "023763": "批量接口缺该基金的有效净值",
          "023764": "批量接口缺该基金的有效净值",
          "024055": "批量接口缺该基金的有效净值",
          "024056": "批量接口缺该基金的有效净值",
          "024148": "批量接口缺该基金的有效净值",
          "024149": "批量接口缺该基金的有效净值",
          "024166": "批量接口缺该基金的有效净值",
          "024167": "批量接口缺该基金的有效净值",
          "024237": "批量接口缺该基金的有效净值",
          "024393": "批量接口缺该基金的有效净值",
          "024394": "批量接口缺该基金的有效净值",
          "025330": "批量接口缺该基金的有效净值",
          "026206": "批量接口缺该基金的有效净值",
          "026207": "批量接口缺该基金的有效净值",
          "026534": "批量接口缺该基金的有效净值",
          "026535": "批量接口缺该基金的有效净值",
          "027164": "批量接口缺该基金的有效净值",
          "027165": "批量接口缺该基金的有效净值",
          "027765": "批量接口缺该基金的有效净值",
          "027766": "批量接口缺该基金的有效净值",
          "040001": "批量接口缺该基金的有效净值",
          "040002": "批量接口缺该基金的有效净值",
          "040005": "批量接口缺该基金的有效净值",
          "040008": "批量接口缺该基金的有效净值",
          "040009": "批量接口缺该基金的有效净值",
          "040011": "批量接口缺该基金的有效净值",
          "040012": "批量接口缺该基金的有效净值",
          "040015": "批量接口缺该基金的有效净值",
          "040016": "批量接口缺该基金的有效净值",
          "040022": "批量接口缺该基金的有效净值",
          "040025": "批量接口缺该基金的有效净值",
          "040035": "批量接口缺该基金的有效净值",
          "040046": "批量接口缺该基金的有效净值",
          "050001": "批量接口缺该基金的有效净值",
          "050002": "批量接口缺该基金的有效净值",
          "050004": "批量接口缺该基金的有效净值",
          "050009": "批量接口缺该基金的有效净值",
          "050010": "批量接口缺该基金的有效净值",
          "050011": "批量接口缺该基金的有效净值",
          "050021": "批量接口缺该基金的有效净值",
          "050023": "批量接口缺该基金的有效净值",
          "050025": "批量接口缺该基金的有效净值",
          "050111": "批量接口缺该基金的有效净值",
          "070001": "批量接口缺该基金的有效净值",
          "070002": "批量接口缺该基金的有效净值",
          "070003": "批量接口缺该基金的有效净值",
          "070005": "批量接口缺该基金的有效净值",
          "070006": "批量接口缺该基金的有效净值",
          "070010": "批量接口缺该基金的有效净值",
          "070015": "批量接口缺该基金的有效净值",
          "070018": "批量接口缺该基金的有效净值",
          "070019": "批量接口缺该基金的有效净值",
          "070022": "批量接口缺该基金的有效净值",
          "070027": "批量接口缺该基金的有效净值",
          "070032": "批量接口缺该基金的有效净值",
          "080001": "批量接口缺该基金的有效净值",
          "080002": "批量接口缺该基金的有效净值",
          "080005": "批量接口缺该基金的有效净值",
          "080012": "批量接口缺该基金的有效净值",
          "090001": "批量接口缺该基金的有效净值",
          "090002": "批量接口缺该基金的有效净值",
          "090003": "批量接口缺该基金的有效净值",
          "090004": "批量接口缺该基金的有效净值",
          "090007": "批量接口缺该基金的有效净值",
          "090009": "批量接口缺该基金的有效净值",
          "090010": "批量接口缺该基金的有效净值",
          "090013": "批量接口缺该基金的有效净值",
          "090015": "批量接口缺该基金的有效净值",
          "090016": "批量接口缺该基金的有效净值",
          "090018": "批量接口缺该基金的有效净值",
          "090019": "批量接口缺该基金的有效净值",
          "092002": "批量接口缺该基金的有效净值",
          "096001": "批量接口缺该基金的有效净值",
          "100016": "批量接口缺该基金的有效净值",
          "100018": "批量接口缺该基金的有效净值",
          "100020": "批量接口缺该基金的有效净值",
          "100029": "批量接口缺该基金的有效净值",
          "100032": "批量接口缺该基金的有效净值",
          "100035": "批量接口缺该基金的有效净值",
          "100037": "批量接口缺该基金的有效净值",
          "100039": "批量接口缺该基金的有效净值",
          "100051": "批量接口缺该基金的有效净值",
          "100055": "批量接口缺该基金的有效净值",
          "100058": "批量接口缺该基金的有效净值",
          "100060": "批量接口缺该基金的有效净值",
          "100061": "批量接口缺该基金的有效净值",
          "110001": "批量接口缺该基金的有效净值",
          "110002": "批量接口缺该基金的有效净值",
          "110003": "批量接口缺该基金的有效净值",
          "110005": "批量接口缺该基金的有效净值",
          "110008": "批量接口缺该基金的有效净值",
          "110009": "批量接口缺该基金的有效净值",
          "110012": "批量接口缺该基金的有效净值",
          "110013": "批量接口缺该基金的有效净值",
          "110015": "批量接口缺该基金的有效净值",
          "110017": "批量接口缺该基金的有效净值",
          "110021": "批量接口缺该基金的有效净值",
          "110022": "批量接口缺该基金的有效净值",
          "110023": "批量接口缺该基金的有效净值",
          "110025": "批量接口缺该基金的有效净值",
          "110026": "批量接口缺该基金的有效净值",
          "110027": "批量接口缺该基金的有效净值",
          "110029": "批量接口缺该基金的有效净值",
          "110030": "批量接口缺该基金的有效净值",
          "110031": "批量接口缺该基金的有效净值",
          "110035": "批量接口缺该基金的有效净值",
          "112002": "批量接口缺该基金的有效净值",
          "118002": "批量接口缺该基金的有效净值",
          "121002": "批量接口缺该基金的有效净值",
          "121003": "批量接口缺该基金的有效净值",
          "121005": "批量接口缺该基金的有效净值",
          "121006": "批量接口缺该基金的有效净值",
          "121008": "批量接口缺该基金的有效净值",
          "121009": "批量接口缺该基金的有效净值",
          "121010": "批量接口缺该基金的有效净值",
          "121012": "批量接口缺该基金的有效净值",
          "128112": "批量接口缺该基金的有效净值",
          "150103": "批量接口缺该基金的有效净值",
          "150968": "批量接口缺该基金的有效净值",
          "151001": "批量接口缺该基金的有效净值",
          "158042": "批量接口缺该基金的有效净值",
          "159100": "批量接口缺该基金的有效净值",
          "159202": "批量接口缺该基金的有效净值",
          "159303": "批量接口缺该基金的有效净值",
          "159329": "批量接口缺该基金的有效净值",
          "159338": "批量接口缺该基金的有效净值",
          "159501": "批量接口缺该基金的有效净值",
          "159502": "批量接口缺该基金的有效净值",
          "159509": "批量接口缺该基金的有效净值",
          "159511": "批量接口缺该基金的有效净值",
          "159513": "批量接口缺该基金的有效净值",
          "159516": "批量接口缺该基金的有效净值",
          "159518": "批量接口缺该基金的有效净值",
          "159519": "批量接口缺该基金的有效净值",
          "159529": "批量接口缺该基金的有效净值",
          "159532": "批量接口缺该基金的有效净值",
          "159557": "批量接口缺该基金的有效净值",
          "159561": "批量接口缺该基金的有效净值",
          "159577": "批量接口缺该基金的有效净值",
          "159593": "批量接口缺该基金的有效净值",
          "159605": "批量接口缺该基金的有效净值",
          "159607": "批量接口缺该基金的有效净值",
          "159611": "批量接口缺该基金的有效净值",
          "159612": "批量接口缺该基金的有效净值",
          "159615": "批量接口缺该基金的有效净值",
          "159632": "批量接口缺该基金的有效净值",
          "159655": "批量接口缺该基金的有效净值",
          "159659": "批量接口缺该基金的有效净值",
          "159660": "批量接口缺该基金的有效净值",
          "159663": "批量接口缺该基金的有效净值",
          "159665": "批量接口缺该基金的有效净值",
          "159666": "批量接口缺该基金的有效净值",
          "159667": "批量接口缺该基金的有效净值",
          "159687": "批量接口缺该基金的有效净值",
          "159688": "批量接口缺该基金的有效净值",
          "159690": "批量接口缺该基金的有效净值",
          "159695": "批量接口缺该基金的有效净值",
          "159696": "批量接口缺该基金的有效净值",
          "159699": "批量接口缺该基金的有效净值",
          "159740": "批量接口缺该基金的有效净值",
          "159741": "批量接口缺该基金的有效净值",
          "159742": "批量接口缺该基金的有效净值",
          "159747": "批量接口缺该基金的有效净值",
          "159750": "批量接口缺该基金的有效净值",
          "159755": "批量接口缺该基金的有效净值",
          "159787": "批量接口缺该基金的有效净值",
          "159811": "批量接口缺该基金的有效净值",
          "159822": "批量接口缺该基金的有效净值",
          "159850": "批量接口缺该基金的有效净值",
          "159866": "批量接口缺该基金的有效净值",
          "159869": "批量接口缺该基金的有效净值",
          "159892": "批量接口缺该基金的有效净值",
          "159901": "批量接口缺该基金的有效净值",
          "159909": "批量接口缺该基金的有效净值",
          "159915": "批量接口缺该基金的有效净值",
          "159920": "批量接口缺该基金的有效净值",
          "159928": "批量接口缺该基金的有效净值",
          "159937": "批量接口缺该基金的有效净值",
          "159941": "批量接口缺该基金的有效净值",
          "159957": "批量接口缺该基金的有效净值",
          "159958": "批量接口缺该基金的有效净值",
          "159961": "批量接口缺该基金的有效净值",
          "159964": "批量接口缺该基金的有效净值",
          "159967": "批量接口缺该基金的有效净值",
          "159968": "批量接口缺该基金的有效净值",
          "159971": "批量接口缺该基金的有效净值",
          "159973": "批量接口缺该基金的有效净值",
          "159977": "批量接口缺该基金的有效净值",
          "159985": "批量接口缺该基金的有效净值",
          "159992": "批量接口缺该基金的有效净值",
          "159995": "批量接口缺该基金的有效净值",
          "159996": "批量接口缺该基金的有效净值",
          "159998": "批量接口缺该基金的有效净值",
          "160105": "批量接口缺该基金的有效净值",
          "160106": "批量接口缺该基金的有效净值",
          "160127": "批量接口缺该基金的有效净值",
          "160133": "批量接口缺该基金的有效净值",
          "160137": "批量接口缺该基金的有效净值",
          "160140": "批量接口缺该基金的有效净值",
          "160141": "批量接口缺该基金的有效净值",
          "160213": "批量接口缺该基金的有效净值",
          "160221": "批量接口缺该基金的有效净值",
          "160222": "批量接口缺该基金的有效净值",
          "160324": "批量接口缺该基金的有效净值",
          "160416": "批量接口缺该基金的有效净值",
          "160505": "批量接口缺该基金的有效净值",
          "160512": "批量接口缺该基金的有效净值",
          "160513": "批量接口缺该基金的有效净值",
          "160517": "批量接口缺该基金的有效净值",
          "160518": "批量接口缺该基金的有效净值",
          "160603": "批量接口缺该基金的有效净值",
          "160605": "批量接口缺该基金的有效净值",
          "160607": "批量接口缺该基金的有效净值",
          "160610": "批量接口缺该基金的有效净值",
          "160613": "批量接口缺该基金的有效净值",
          "160618": "批量接口缺该基金的有效净值",
          "160620": "批量接口缺该基金的有效净值",
          "160624": "批量接口缺该基金的有效净值",
          "160626": "批量接口缺该基金的有效净值",
          "160627": "批量接口缺该基金的有效净值",
          "160706": "批量接口缺该基金的有效净值",
          "160717": "批量接口缺该基金的有效净值",
          "160723": "批量接口缺该基金的有效净值",
          "160806": "批量接口缺该基金的有效净值",
          "160807": "批量接口缺该基金的有效净值",
          "160813": "批量接口缺该基金的有效净值",
          "160916": "批量接口缺该基金的有效净值",
          "160918": "批量接口缺该基金的有效净值",
          "160919": "批量接口缺该基金的有效净值",
          "160924": "批量接口缺该基金的有效净值",
          "161005": "批量接口缺该基金的有效净值",
          "161010": "批量接口缺该基金的有效净值",
          "161015": "批量接口缺该基金的有效净值",
          "161017": "批量接口缺该基金的有效净值",
          "161019": "批量接口缺该基金的有效净值",
          "161029": "批量接口缺该基金的有效净值",
          "161037": "批量接口缺该基金的有效净值",
          "161039": "批量接口缺该基金的有效净值",
          "161115": "批量接口缺该基金的有效净值",
          "161121": "批量接口缺该基金的有效净值",
          "161124": "批量接口缺该基金的有效净值",
          "161125": "批量接口缺该基金的有效净值",
          "161126": "批量接口缺该基金的有效净值",
          "161127": "批量接口缺该基金的有效净值",
          "161128": "批量接口缺该基金的有效净值",
          "161129": "批量接口缺该基金的有效净值",
          "161130": "批量接口缺该基金的有效净值",
          "161132": "批量接口缺该基金的有效净值",
          "161217": "批量接口缺该基金的有效净值",
          "161219": "批量接口缺该基金的有效净值",
          "161222": "批量接口缺该基金的有效净值",
          "161225": "批量接口缺该基金的有效净值",
          "161505": "批量接口缺该基金的有效净值",
          "161604": "批量接口缺该基金的有效净值",
          "161606": "批量接口缺该基金的有效净值",
          "161607": "批量接口缺该基金的有效净值",
          "161611": "批量接口缺该基金的有效净值",
          "161613": "批量接口缺该基金的有效净值",
          "161626": "批量接口缺该基金的有效净值",
          "161631": "批量接口缺该基金的有效净值",
          "161706": "批量接口缺该基金的有效净值",
          "161715": "批量接口缺该基金的有效净值",
          "161723": "批量接口缺该基金的有效净值",
          "161724": "批量接口缺该基金的有效净值",
          "161725": "批量接口缺该基金的有效净值",
          "161729": "批量接口缺该基金的有效净值",
          "161810": "批量接口缺该基金的有效净值",
          "161831": "批量接口缺该基金的有效净值",
          "161903": "批量接口缺该基金的有效净值",
          "161907": "批量接口缺该基金的有效净值",
          "161908": "批量接口缺该基金的有效净值",
          "161912": "批量接口缺该基金的有效净值",
          "162006": "批量接口缺该基金的有效净值",
          "162102": "批量接口缺该基金的有效净值",
          "162105": "批量接口缺该基金的有效净值",
          "162201": "批量接口缺该基金的有效净值",
          "162204": "批量接口缺该基金的有效净值",
          "162208": "批量接口缺该基金的有效净值",
          "162210": "批量接口缺该基金的有效净值",
          "162213": "批量接口缺该基金的有效净值",
          "162214": "批量接口缺该基金的有效净值",
          "162216": "批量接口缺该基金的有效净值",
          "162411": "批量接口缺该基金的有效净值",
          "162415": "批量接口缺该基金的有效净值",
          "162607": "批量接口缺该基金的有效净值",
          "162719": "批量接口缺该基金的有效净值",
          "163003": "批量接口缺该基金的有效净值",
          "163005": "批量接口缺该基金的有效净值",
          "163110": "批量接口缺该基金的有效净值",
          "163116": "批量接口缺该基金的有效净值",
          "163302": "批量接口缺该基金的有效净值",
          "163402": "批量接口缺该基金的有效净值",
          "163406": "批量接口缺该基金的有效净值",
          "163407": "批量接口缺该基金的有效净值",
          "163411": "批量接口缺该基金的有效净值",
          "163412": "批量接口缺该基金的有效净值",
          "163415": "批量接口缺该基金的有效净值",
          "163417": "批量接口缺该基金的有效净值",
          "163801": "批量接口缺该基金的有效净值",
          "163803": "批量接口缺该基金的有效净值",
          "163804": "批量接口缺该基金的有效净值",
          "163807": "批量接口缺该基金的有效净值",
          "163808": "批量接口缺该基金的有效净值",
          "163810": "批量接口缺该基金的有效净值",
          "163811": "批量接口缺该基金的有效净值",
          "163819": "批量接口缺该基金的有效净值",
          "163822": "批量接口缺该基金的有效净值",
          "164205": "批量接口缺该基金的有效净值",
          "164208": "批量接口缺该基金的有效净值",
          "164210": "批量接口缺该基金的有效净值",
          "164212": "批量接口缺该基金的有效净值",
          "164703": "批量接口缺该基金的有效净值",
          "164705": "批量接口缺该基金的有效净值",
          "164906": "批量接口缺该基金的有效净值",
          "165310": "批量接口缺该基金的有效净值",
          "165312": "批量接口缺该基金的有效净值",
          "165313": "批量接口缺该基金的有效净值",
          "165509": "批量接口缺该基金的有效净值",
          "165516": "批量接口缺该基金的有效净值",
          "165517": "批量接口缺该基金的有效净值",
          "165520": "批量接口缺该基金的有效净值",
          "165531": "批量接口缺该基金的有效净值",
          "166001": "批量接口缺该基金的有效净值",
          "166002": "批量接口缺该基金的有效净值",
          "166005": "批量接口缺该基金的有效净值",
          "166009": "批量接口缺该基金的有效净值",
          "166010": "批量接口缺该基金的有效净值",
          "166011": "批量接口缺该基金的有效净值",
          "166019": "批量接口缺该基金的有效净值",
          "166020": "批量接口缺该基金的有效净值",
          "166301": "批量接口缺该基金的有效净值",
          "166802": "批量接口缺该基金的有效净值",
          "167002": "批量接口缺该基金的有效净值",
          "168401": "批量接口缺该基金的有效净值",
          "168601": "批量接口缺该基金的有效净值",
          "169101": "批量接口缺该基金的有效净值",
          "169102": "批量接口缺该基金的有效净值",
          "169103": "批量接口缺该基金的有效净值",
          "169104": "批量接口缺该基金的有效净值",
          "169105": "批量接口缺该基金的有效净值",
          "180001": "批量接口缺该基金的有效净值",
          "180003": "批量接口缺该基金的有效净值",
          "180010": "批量接口缺该基金的有效净值",
          "180012": "批量接口缺该基金的有效净值",
          "180015": "批量接口缺该基金的有效净值",
          "180018": "批量接口缺该基金的有效净值",
          "180031": "批量接口缺该基金的有效净值",
          "200001": "批量接口缺该基金的有效净值",
          "200002": "批量接口缺该基金的有效净值",
          "200007": "批量接口缺该基金的有效净值",
          "200012": "批量接口缺该基金的有效净值",
          "200015": "批量接口缺该基金的有效净值",
          "202001": "批量接口缺该基金的有效净值",
          "202002": "批量接口缺该基金的有效净值",
          "202011": "批量接口缺该基金的有效净值",
          "202023": "批量接口缺该基金的有效净值",
          "202027": "批量接口缺该基金的有效净值",
          "202105": "批量接口缺该基金的有效净值",
          "202107": "批量接口缺该基金的有效净值",
          "202212": "批量接口缺该基金的有效净值",
          "202213": "批量接口缺该基金的有效净值",
          "206001": "批量接口缺该基金的有效净值",
          "206002": "批量接口缺该基金的有效净值",
          "206009": "批量接口缺该基金的有效净值",
          "206012": "批量接口缺该基金的有效净值",
          "206018": "批量接口缺该基金的有效净值",
          "210002": "批量接口缺该基金的有效净值",
          "210003": "批量接口缺该基金的有效净值",
          "210004": "批量接口缺该基金的有效净值",
          "213001": "批量接口缺该基金的有效净值",
          "213008": "批量接口缺该基金的有效净值",
          "213010": "批量接口缺该基金的有效净值",
          "217001": "批量接口缺该基金的有效净值",
          "217008": "批量接口缺该基金的有效净值",
          "217010": "批量接口缺该基金的有效净值",
          "217011": "批量接口缺该基金的有效净值",
          "217013": "批量接口缺该基金的有效净值",
          "217016": "批量接口缺该基金的有效净值",
          "217018": "批量接口缺该基金的有效净值",
          "217019": "批量接口缺该基金的有效净值",
          "217020": "批量接口缺该基金的有效净值",
          "217021": "批量接口缺该基金的有效净值",
          "217022": "批量接口缺该基金的有效净值",
          "217023": "批量接口缺该基金的有效净值",
          "217024": "批量接口缺该基金的有效净值",
          "217027": "批量接口缺该基金的有效净值",
          "229002": "批量接口缺该基金的有效净值",
          "233005": "批量接口缺该基金的有效净值",
          "233007": "批量接口缺该基金的有效净值",
          "233011": "批量接口缺该基金的有效净值",
          "240001": "批量接口缺该基金的有效净值",
          "240002": "批量接口缺该基金的有效净值",
          "240003": "批量接口缺该基金的有效净值",
          "240004": "批量接口缺该基金的有效净值",
          "240005": "批量接口缺该基金的有效净值",
          "240008": "批量接口缺该基金的有效净值",
          "240009": "批量接口缺该基金的有效净值",
          "240011": "批量接口缺该基金的有效净值",
          "240012": "批量接口缺该基金的有效净值",
          "240016": "批量接口缺该基金的有效净值",
          "240017": "批量接口缺该基金的有效净值",
          "240018": "批量接口缺该基金的有效净值",
          "240020": "批量接口缺该基金的有效净值",
          "240022": "批量接口缺该基金的有效净值",
          "255010": "批量接口缺该基金的有效净值",
          "257010": "批量接口缺该基金的有效净值",
          "257020": "批量接口缺该基金的有效净值",
          "257030": "批量接口缺该基金的有效净值",
          "257070": "批量接口缺该基金的有效净值",
          "260101": "批量接口缺该基金的有效净值",
          "260103": "批量接口缺该基金的有效净值",
          "260108": "批量接口缺该基金的有效净值",
          "260111": "批量接口缺该基金的有效净值",
          "260112": "批量接口缺该基金的有效净值",
          "260115": "批量接口缺该基金的有效净值",
          "260117": "批量接口缺该基金的有效净值",
          "270002": "批量接口缺该基金的有效净值",
          "270005": "批量接口缺该基金的有效净值",
          "270006": "批量接口缺该基金的有效净值",
          "270007": "批量接口缺该基金的有效净值",
          "270021": "批量接口缺该基金的有效净值",
          "270023": "批量接口缺该基金的有效净值",
          "270028": "批量接口缺该基金的有效净值",
          "270042": "批量接口缺该基金的有效净值",
          "288001": "批量接口缺该基金的有效净值",
          "288002": "批量接口缺该基金的有效净值",
          "288102": "批量接口缺该基金的有效净值",
          "290011": "批量接口缺该基金的有效净值",
          "310308": "批量接口缺该基金的有效净值",
          "310318": "批量接口缺该基金的有效净值",
          "310358": "批量接口缺该基金的有效净值",
          "310398": "批量接口缺该基金的有效净值",
          "320001": "批量接口缺该基金的有效净值",
          "320003": "批量接口缺该基金的有效净值",
          "320004": "批量接口缺该基金的有效净值",
          "320005": "批量接口缺该基金的有效净值",
          "320006": "批量接口缺该基金的有效净值",
          "320007": "批量接口缺该基金的有效净值",
          "320010": "批量接口缺该基金的有效净值",
          "320011": "批量接口缺该基金的有效净值",
          "320012": "批量接口缺该基金的有效净值",
          "320015": "批量接口缺该基金的有效净值",
          "320016": "批量接口缺该基金的有效净值",
          "320021": "批量接口缺该基金的有效净值",
          "320022": "批量接口缺该基金的有效净值",
          "340006": "批量接口缺该基金的有效净值",
          "340007": "批量接口缺该基金的有效净值",
          "340008": "批量接口缺该基金的有效净值",
          "340009": "批量接口缺该基金的有效净值",
          "360001": "批量接口缺该基金的有效净值",
          "360006": "批量接口缺该基金的有效净值",
          "360008": "批量接口缺该基金的有效净值",
          "360011": "批量接口缺该基金的有效净值",
          "360012": "批量接口缺该基金的有效净值",
          "360013": "批量接口缺该基金的有效净值",
          "360016": "批量接口缺该基金的有效净值",
          "370024": "批量接口缺该基金的有效净值",
          "370027": "批量接口缺该基金的有效净值",
          "373020": "批量接口缺该基金的有效净值",
          "375010": "批量接口缺该基金的有效净值",
          "377010": "批量接口缺该基金的有效净值",
          "377240": "批量接口缺该基金的有效净值",
          "378010": "批量接口缺该基金的有效净值",
          "379010": "批量接口缺该基金的有效净值",
          "380009": "批量接口缺该基金的有效净值",
          "398001": "批量接口缺该基金的有效净值",
          "398011": "批量接口缺该基金的有效净值",
          "400001": "批量接口缺该基金的有效净值",
          "400003": "批量接口缺该基金的有效净值",
          "400027": "批量接口缺该基金的有效净值",
          "410001": "批量接口缺该基金的有效净值",
          "410007": "批量接口缺该基金的有效净值",
          "410008": "批量接口缺该基金的有效净值",
          "420001": "批量接口缺该基金的有效净值",
          "420003": "批量接口缺该基金的有效净值",
          "420102": "批量接口缺该基金的有效净值",
          "450001": "批量接口缺该基金的有效净值",
          "450002": "批量接口缺该基金的有效净值",
          "450003": "批量接口缺该基金的有效净值",
          "450004": "批量接口缺该基金的有效净值",
          "450005": "批量接口缺该基金的有效净值",
          "450009": "批量接口缺该基金的有效净值",
          "450010": "批量接口缺该基金的有效净值",
          "457001": "批量接口缺该基金的有效净值",
          "460005": "批量接口缺该基金的有效净值",
          "460007": "批量接口缺该基金的有效净值",
          "460009": "批量接口缺该基金的有效净值",
          "470008": "批量接口缺该基金的有效净值",
          "470009": "批量接口缺该基金的有效净值",
          "470018": "批量接口缺该基金的有效净值",
          "470021": "批量接口缺该基金的有效净值",
          "470058": "批量接口缺该基金的有效净值",
          "470098": "批量接口缺该基金的有效净值",
          "481001": "批量接口缺该基金的有效净值",
          "481010": "批量接口缺该基金的有效净值",
          "481015": "批量接口缺该基金的有效净值",
          "481017": "批量接口缺该基金的有效净值",
          "483003": "批量接口缺该基金的有效净值",
          "485105": "批量接口缺该基金的有效净值",
          "485107": "批量接口缺该基金的有效净值",
          "485111": "批量接口缺该基金的有效净值",
          "487016": "批量接口缺该基金的有效净值",
          "487021": "批量接口缺该基金的有效净值",
          "501015": "批量接口缺该基金的有效净值",
          "501018": "批量接口缺该基金的有效净值",
          "501022": "批量接口缺该基金的有效净值",
          "501025": "批量接口缺该基金的有效净值",
          "501046": "批量接口缺该基金的有效净值",
          "501051": "批量接口缺该基金的有效净值",
          "501054": "批量接口缺该基金的有效净值",
          "501057": "批量接口缺该基金的有效净值",
          "501059": "批量接口缺该基金的有效净值",
          "501060": "批量接口缺该基金的有效净值",
          "501070": "批量接口缺该基金的有效净值",
          "501073": "批量接口缺该基金的有效净值",
          "501075": "批量接口缺该基金的有效净值",
          "501077": "批量接口缺该基金的有效净值",
          "501078": "批量接口缺该基金的有效净值",
          "501079": "批量接口缺该基金的有效净值",
          "501083": "批量接口缺该基金的有效净值",
          "501225": "批量接口缺该基金的有效净值",
          "501226": "批量接口缺该基金的有效净值",
          "501312": "批量接口缺该基金的有效净值",
          "506009": "批量接口缺该基金的有效净值",
          "510050": "批量接口缺该基金的有效净值",
          "510180": "批量接口缺该基金的有效净值",
          "510300": "批量接口缺该基金的有效净值",
          "510500": "批量接口缺该基金的有效净值",
          "510630": "批量接口缺该基金的有效净值",
          "510900": "批量接口缺该基金的有效净值",
          "511010": "批量接口缺该基金的有效净值",
          "512000": "批量接口缺该基金的有效净值",
          "512010": "批量接口缺该基金的有效净值",
          "512040": "批量接口缺该基金的有效净值",
          "512070": "批量接口缺该基金的有效净值",
          "512090": "批量接口缺该基金的有效净值",
          "512100": "批量接口缺该基金的有效净值",
          "512170": "批量接口缺该基金的有效净值",
          "512190": "批量接口缺该基金的有效净值",
          "512200": "批量接口缺该基金的有效净值",
          "512220": "批量接口缺该基金的有效净值",
          "512290": "批量接口缺该基金的有效净值",
          "512400": "批量接口缺该基金的有效净值",
          "512450": "批量接口缺该基金的有效净值",
          "512480": "批量接口缺该基金的有效净值",
          "512580": "批量接口缺该基金的有效净值",
          "512600": "批量接口缺该基金的有效净值",
          "512660": "批量接口缺该基金的有效净值",
          "512690": "批量接口缺该基金的有效净值",
          "512760": "批量接口缺该基金的有效净值",
          "512770": "批量接口缺该基金的有效净值",
          "512800": "批量接口缺该基金的有效净值",
          "512890": "批量接口缺该基金的有效净值",
          "513000": "批量接口缺该基金的有效净值",
          "513010": "批量接口缺该基金的有效净值",
          "513030": "批量接口缺该基金的有效净值",
          "513050": "批量接口缺该基金的有效净值",
          "513060": "批量接口缺该基金的有效净值",
          "513080": "批量接口缺该基金的有效净值",
          "513100": "批量接口缺该基金的有效净值",
          "513110": "批量接口缺该基金的有效净值",
          "513120": "批量接口缺该基金的有效净值",
          "513130": "批量接口缺该基金的有效净值",
          "513140": "批量接口缺该基金的有效净值",
          "513170": "批量接口缺该基金的有效净值",
          "513180": "批量接口缺该基金的有效净值",
          "513210": "批量接口缺该基金的有效净值",
          "513220": "批量接口缺该基金的有效净值",
          "513260": "批量接口缺该基金的有效净值",
          "513280": "批量接口缺该基金的有效净值",
          "513290": "批量接口缺该基金的有效净值",
          "513300": "批量接口缺该基金的有效净值",
          "513310": "批量接口缺该基金的有效净值",
          "513330": "批量接口缺该基金的有效净值",
          "513350": "批量接口缺该基金的有效净值",
          "513360": "批量接口缺该基金的有效净值",
          "513380": "批量接口缺该基金的有效净值",
          "513390": "批量接口缺该基金的有效净值",
          "513400": "批量接口缺该基金的有效净值",
          "513500": "批量接口缺该基金的有效净值",
          "513520": "批量接口缺该基金的有效净值",
          "513530": "批量接口缺该基金的有效净值",
          "513580": "批量接口缺该基金的有效净值",
          "513650": "批量接口缺该基金的有效净值",
          "513730": "批量接口缺该基金的有效净值",
          "513800": "批量接口缺该基金的有效净值",
          "513810": "批量接口缺该基金的有效净值",
          "513850": "批量接口缺该基金的有效净值",
          "513870": "批量接口缺该基金的有效净值",
          "513880": "批量接口缺该基金的有效净值",
          "513890": "批量接口缺该基金的有效净值",
          "513950": "批量接口缺该基金的有效净值",
          "513970": "批量接口缺该基金的有效净值",
          "515000": "批量接口缺该基金的有效净值",
          "515050": "批量接口缺该基金的有效净值",
          "515070": "批量接口缺该基金的有效净值",
          "515150": "批量接口缺该基金的有效净值",
          "515170": "批量接口缺该基金的有效净值",
          "515210": "批量接口缺该基金的有效净值",
          "515220": "批量接口缺该基金的有效净值",
          "515230": "批量接口缺该基金的有效净值",
          "515250": "批量接口缺该基金的有效净值",
          "515400": "批量接口缺该基金的有效净值",
          "515700": "批量接口缺该基金的有效净值",
          "515790": "批量接口缺该基金的有效净值",
          "515880": "批量接口缺该基金的有效净值",
          "516070": "批量接口缺该基金的有效净值",
          "516110": "批量接口缺该基金的有效净值",
          "516150": "批量接口缺该基金的有效净值",
          "516160": "批量接口缺该基金的有效净值",
          "516220": "批量接口缺该基金的有效净值",
          "516510": "批量接口缺该基金的有效净值",
          "516550": "批量接口缺该基金的有效净值",
          "516800": "批量接口缺该基金的有效净值",
          "516970": "批量接口缺该基金的有效净值",
          "518880": "批量接口缺该基金的有效净值",
          "519001": "批量接口缺该基金的有效净值",
          "519003": "批量接口缺该基金的有效净值",
          "519005": "批量接口缺该基金的有效净值",
          "519008": "批量接口缺该基金的有效净值",
          "519011": "批量接口缺该基金的有效净值",
          "519013": "批量接口缺该基金的有效净值",
          "519015": "批量接口缺该基金的有效净值",
          "519017": "批量接口缺该基金的有效净值",
          "519018": "批量接口缺该基金的有效净值",
          "519019": "批量接口缺该基金的有效净值",
          "519020": "批量接口缺该基金的有效净值",
          "519025": "批量接口缺该基金的有效净值",
          "519029": "批量接口缺该基金的有效净值",
          "519030": "批量接口缺该基金的有效净值",
          "519033": "批量接口缺该基金的有效净值",
          "519035": "批量接口缺该基金的有效净值",
          "519066": "批量接口缺该基金的有效净值",
          "519068": "批量接口缺该基金的有效净值",
          "519069": "批量接口缺该基金的有效净值",
          "519089": "批量接口缺该基金的有效净值",
          "519091": "批量接口缺该基金的有效净值",
          "519097": "批量接口缺该基金的有效净值",
          "519100": "批量接口缺该基金的有效净值",
          "519116": "批量接口缺该基金的有效净值",
          "519120": "批量接口缺该基金的有效净值",
          "519133": "批量接口缺该基金的有效净值",
          "519150": "批量接口缺该基金的有效净值",
          "519162": "批量接口缺该基金的有效净值",
          "519181": "批量接口缺该基金的有效净值",
          "519185": "批量接口缺该基金的有效净值",
          "519191": "批量接口缺该基金的有效净值",
          "519195": "批量接口缺该基金的有效净值",
          "519196": "批量接口缺该基金的有效净值",
          "519198": "批量接口缺该基金的有效净值",
          "519212": "批量接口缺该基金的有效净值",
          "519644": "批量接口缺该基金的有效净值",
          "519655": "批量接口缺该基金的有效净值",
          "519668": "批量接口缺该基金的有效净值",
          "519669": "批量接口缺该基金的有效净值",
          "519670": "批量接口缺该基金的有效净值",
          "519671": "批量接口缺该基金的有效净值",
          "519672": "批量接口缺该基金的有效净值",
          "519674": "批量接口缺该基金的有效净值",
          "519677": "批量接口缺该基金的有效净值",
          "519679": "批量接口缺该基金的有效净值",
          "519680": "批量接口缺该基金的有效净值",
          "519688": "批量接口缺该基金的有效净值",
          "519690": "批量接口缺该基金的有效净值",
          "519692": "批量接口缺该基金的有效净值",
          "519696": "批量接口缺该基金的有效净值",
          "519697": "批量接口缺该基金的有效净值",
          "519698": "批量接口缺该基金的有效净值",
          "519700": "批量接口缺该基金的有效净值",
          "519702": "批量接口缺该基金的有效净值",
          "519704": "批量接口缺该基金的有效净值",
          "519712": "批量接口缺该基金的有效净值",
          "519714": "批量接口缺该基金的有效净值",
          "519726": "批量接口缺该基金的有效净值",
          "519727": "批量接口缺该基金的有效净值",
          "519736": "批量接口缺该基金的有效净值",
          "519756": "批量接口缺该基金的有效净值",
          "519766": "批量接口缺该基金的有效净值",
          "519772": "批量接口缺该基金的有效净值",
          "519773": "批量接口缺该基金的有效净值",
          "519778": "批量接口缺该基金的有效净值",
          "519908": "批量接口缺该基金的有效净值",
          "519909": "批量接口缺该基金的有效净值",
          "519918": "批量接口缺该基金的有效净值",
          "519929": "批量接口缺该基金的有效净值",
          "519935": "批量接口缺该基金的有效净值",
          "519975": "批量接口缺该基金的有效净值",
          "519979": "批量接口缺该基金的有效净值",
          "519981": "批量接口缺该基金的有效净值",
          "519995": "批量接口缺该基金的有效净值",
          "519997": "批量接口缺该基金的有效净值",
          "520500": "批量接口缺该基金的有效净值",
          "520520": "批量接口缺该基金的有效净值",
          "520570": "批量接口缺该基金的有效净值",
          "520580": "批量接口缺该基金的有效净值",
          "520590": "批量接口缺该基金的有效净值",
          "520830": "批量接口缺该基金的有效净值",
          "520870": "批量接口缺该基金的有效净值",
          "520920": "批量接口缺该基金的有效净值",
          "530001": "批量接口缺该基金的有效净值",
          "530003": "批量接口缺该基金的有效净值",
          "530006": "批量接口缺该基金的有效净值",
          "530008": "批量接口缺该基金的有效净值",
          "530011": "批量接口缺该基金的有效净值",
          "530012": "批量接口缺该基金的有效净值",
          "530017": "批量接口缺该基金的有效净值",
          "530020": "批量接口缺该基金的有效净值",
          "539001": "批量接口缺该基金的有效净值",
          "539002": "批量接口缺该基金的有效净值",
          "539003": "批量接口缺该基金的有效净值",
          "540006": "批量接口缺该基金的有效净值",
          "540007": "批量接口缺该基金的有效净值",
          "540010": "批量接口缺该基金的有效净值",
          "540012": "批量接口缺该基金的有效净值",
          "550002": "批量接口缺该基金的有效净值",
          "550009": "批量接口缺该基金的有效净值",
          "550015": "批量接口缺该基金的有效净值",
          "561170": "批量接口缺该基金的有效净值",
          "561360": "批量接口缺该基金的有效净值",
          "561980": "批量接口缺该基金的有效净值",
          "562360": "批量接口缺该基金的有效净值",
          "562510": "批量接口缺该基金的有效净值",
          "562660": "批量接口缺该基金的有效净值",
          "563010": "批量接口缺该基金的有效净值",
          "563300": "批量接口缺该基金的有效净值",
          "570001": "批量接口缺该基金的有效净值",
          "570008": "批量接口缺该基金的有效净值",
          "580001": "批量接口缺该基金的有效净值",
          "580008": "批量接口缺该基金的有效净值",
          "580009": "批量接口缺该基金的有效净值",
          "588020": "批量接口缺该基金的有效净值",
          "588030": "批量接口缺该基金的有效净值",
          "588100": "批量接口缺该基金的有效净值",
          "588110": "批量接口缺该基金的有效净值",
          "588120": "批量接口缺该基金的有效净值",
          "588190": "批量接口缺该基金的有效净值",
          "588200": "批量接口缺该基金的有效净值",
          "588220": "批量接口缺该基金的有效净值",
          "588260": "批量接口缺该基金的有效净值",
          "588290": "批量接口缺该基金的有效净值",
          "588460": "批量接口缺该基金的有效净值",
          "590003": "批量接口缺该基金的有效净值",
          "590006": "批量接口缺该基金的有效净值",
          "590009": "批量接口缺该基金的有效净值",
          "610008": "批量接口缺该基金的有效净值",
          "630002": "批量接口缺该基金的有效净值",
          "630007": "批量接口缺该基金的有效净值",
          "630008": "批量接口缺该基金的有效净值",
          "630009": "批量接口缺该基金的有效净值",
          "630010": "批量接口缺该基金的有效净值",
          "630011": "批量接口缺该基金的有效净值",
          "630015": "批量接口缺该基金的有效净值",
          "630016": "批量接口缺该基金的有效净值",
          "660001": "批量接口缺该基金的有效净值",
          "660003": "批量接口缺该基金的有效净值",
          "660004": "批量接口缺该基金的有效净值",
          "660005": "批量接口缺该基金的有效净值",
          "660012": "批量接口缺该基金的有效净值",
          "660015": "批量接口缺该基金的有效净值",
          "671030": "批量接口缺该基金的有效净值",
          "673010": "批量接口缺该基金的有效净值",
          "673060": "批量接口缺该基金的有效净值",
          "673100": "批量接口缺该基金的有效净值",
          "673110": "批量接口缺该基金的有效净值",
          "673141": "批量接口缺该基金的有效净值",
          "675011": "批量接口缺该基金的有效净值",
          "690001": "批量接口缺该基金的有效净值",
          "690002": "批量接口缺该基金的有效净值",
          "690005": "批量接口缺该基金的有效净值",
          "690007": "批量接口缺该基金的有效净值",
          "690011": "批量接口缺该基金的有效净值",
          "700003": "批量接口缺该基金的有效净值",
          "700005": "批量接口缺该基金的有效净值",
          "720001": "批量接口缺该基金的有效净值",
          "720003": "批量接口缺该基金的有效净值",
          "750001": "批量接口缺该基金的有效净值",
          "750002": "批量接口缺该基金的有效净值",
          "952004": "批量接口缺该基金的有效净值"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:20+00:00",
      "exitCode": 0,
      "seconds": 2.44,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:20+00:00",
        "exitCode": 0,
        "seconds": 2.44,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:18+00:00",
      "exitCode": 0,
      "seconds": 50.42,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:18+00:00",
        "exitCode": 0,
        "seconds": 50.42,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:25+00:00",
      "exitCode": 0,
      "seconds": 0.94,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:25+00:00",
        "exitCode": 0,
        "seconds": 0.94,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:25+00:00",
      "exitCode": 0,
      "seconds": 0.84,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:25+00:00",
        "exitCode": 0,
        "seconds": 0.84,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:33+00:00",
      "exitCode": 0,
      "seconds": 0.76,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:33+00:00",
        "exitCode": 0,
        "seconds": 0.76,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2027-01-01T01:31:25+00:00",
      "exitCode": 0,
      "seconds": 0.75,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2027-01-01T01:31:25+00:00",
        "exitCode": 0,
        "seconds": 0.75,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2027-01-01T01:31:34+00:00"
};
