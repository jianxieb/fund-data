var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:07:24+00:00",
      "asOf": "2026-12-24",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 69.97
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:07:24+00:00",
        "asOf": "2026-12-24",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 69.97
        }
      }
    },
    "indices": {
      "status": "timeout",
      "attemptedAt": "2026-12-25T21:07:44+00:00",
      "exitCode": 124,
      "seconds": 90.09,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-25T21:07:44+00:00",
        "exitCode": 124,
        "seconds": 90.09,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-25T21:10:00+00:00",
      "exitCode": 0,
      "seconds": 1.47,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-25T21:10:00+00:00",
        "exitCode": 0,
        "seconds": 1.47,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-25T21:10:13+00:00",
      "exitCode": 0,
      "seconds": 0.58,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-25T21:10:13+00:00",
        "exitCode": 0,
        "seconds": 0.58,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:00+00:00",
      "records": 395,
      "asOf": "2026-12-25",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.43
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:00+00:00",
        "records": 395,
        "asOf": "2026-12-25",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.43
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-25T21:09:57+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:001323": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001323.html"
        },
        "fund:005094": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005094.html"
        },
        "fund:000940": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
        },
        "fund:005851": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005851.html"
        },
        "fund:001018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001018.html"
        },
        "fund:100039": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100039.html"
        },
        "fund:660015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660015.html"
        },
        "fund:005161": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005161.html"
        },
        "fund:001208": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001208.html"
        },
        "fund:006195": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006195.html"
        },
        "fund:006502": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006502.html"
        },
        "fund:005660": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
        },
        "fund:005310": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005310.html"
        },
        "fund:005729": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005729.html"
        },
        "fund:004320": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004320.html"
        },
        "fund:470009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470009.html"
        },
        "fund:501046": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501046.html"
        },
        "fund:090019": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090019.html"
        },
        "fund:671030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_671030.html"
        },
        "fund:005914": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005914.html"
        },
        "fund:005819": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
        },
        "fund:001144": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001144.html"
        },
        "fund:000969": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000969.html"
        },
        "fund:006567": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006567.html"
        },
        "fund:001170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
        },
        "fund:006100": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006100.html"
        },
        "fund:004475": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004475.html"
        },
        "fund:090007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090007.html"
        },
        "fund:001072": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
        },
        "fund:003853": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003853.html"
        },
        "fund:006265": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006265.html"
        },
        "fund:005119": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005119.html"
        },
        "fund:700003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700003.html"
        },
        "fund:004616": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004616.html"
        },
        "fund:005299": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005299.html"
        },
        "fund:020018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020018.html"
        },
        "fund:004448": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004448.html"
        },
        "fund:004958": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
        },
        "fund:270028": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270028.html"
        },
        "fund:006522": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006522.html"
        },
        "fund:310358": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310358.html"
        },
        "fund:004390": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
        },
        "fund:005550": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005550.html"
        },
        "fund:320003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320003.html"
        },
        "fund:000828": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000828.html"
        },
        "fund:481015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
        },
        "fund:000756": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
        },
        "fund:673141": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
        },
        "fund:070027": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070027.html"
        },
        "fund:000717": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
        },
        "fund:001103": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
        },
        "fund:000739": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
        },
        "fund:005576": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005576.html"
        },
        "fund:004890": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004890.html"
        },
        "fund:004818": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
        },
        "fund:006314": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006314.html"
        },
        "fund:501075": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
        },
        "fund:240011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
        },
        "fund:004138": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
        },
        "fund:375010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_375010.html"
        },
        "fund:004450": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004450.html"
        },
        "fund:001302": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001302.html"
        },
        "fund:001008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
        },
        "fund:001244": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
        },
        "fund:952004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_952004.html"
        },
        "fund:004674": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004674.html"
        },
        "fund:580009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
        },
        "fund:004707": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004707.html"
        },
        "fund:004393": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004393.html"
        },
        "fund:090004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090004.html"
        },
        "fund:005794": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005794.html"
        },
        "fund:005472": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005472.html"
        },
        "fund:005876": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005876.html"
        },
        "fund:005741": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005741.html"
        },
        "fund:006392": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006392.html"
        },
        "fund:005001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005001.html"
        },
        "fund:005251": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005251.html"
        },
        "fund:004666": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004666.html"
        },
        "fund:005668": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
        },
        "fund:005669": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005669.html"
        },
        "fund:001186": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
        },
        "fund:001188": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
        },
        "fund:005128": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005128.html"
        },
        "fund:240002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240002.html"
        },
        "fund:450001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
        },
        "fund:000991": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000991.html"
        },
        "fund:005810": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005810.html"
        },
        "fund:001039": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001039.html"
        },
        "fund:501078": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501078.html"
        },
        "fund:006274": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006274.html"
        },
        "fund:006580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006580.html"
        },
        "fund:001105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
        },
        "fund:360016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
        },
        "fund:005136": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005136.html"
        },
        "fund:481010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481010.html"
        },
        "fund:320015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
        },
        "fund:006257": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006257.html"
        },
        "fund:590003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590003.html"
        },
        "fund:004148": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004148.html"
        },
        "fund:004075": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004075.html"
        },
        "fund:450002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450002.html"
        },
        "fund:006348": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006348.html"
        },
        "fund:260115": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260115.html"
        },
        "fund:080005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080005.html"
        },
        "fund:006430": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006430.html"
        },
        "fund:006122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006122.html"
        },
        "fund:001060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
        },
        "fund:000965": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000965.html"
        },
        "fund:070002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070002.html"
        },
        "fund:005176": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
        },
        "fund:005616": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005616.html"
        },
        "fund:005682": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005682.html"
        },
        "fund:006013": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
        },
        "fund:100016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100016.html"
        },
        "fund:257030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257030.html"
        },
        "fund:005955": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005955.html"
        },
        "fund:240004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240004.html"
        },
        "fund:570001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_570001.html"
        },
        "fund:005090": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
        },
        "fund:481017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
        },
        "fund:005743": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005743.html"
        },
        "fund:005840": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
        },
        "fund:040035": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040035.html"
        },
        "fund:240017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
        },
        "fund:006603": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006603.html"
        },
        "fund:003839": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003839.html"
        },
        "fund:673010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673010.html"
        },
        "fund:004355": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004355.html"
        },
        "fund:005826": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005826.html"
        },
        "fund:005225": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005225.html"
        },
        "fund:000967": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000967.html"
        },
        "fund:000916": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000916.html"
        },
        "fund:540007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
        },
        "fund:000928": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000928.html"
        },
        "fund:580008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580008.html"
        },
        "fund:006132": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006132.html"
        },
        "fund:377010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
        },
        "fund:006002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006002.html"
        },
        "fund:270002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270002.html"
        },
        "fund:005732": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005732.html"
        },
        "fund:040008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040008.html"
        },
        "fund:000714": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000714.html"
        },
        "fund:001256": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001256.html"
        },
        "fund:005904": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005904.html"
        },
        "fund:070003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070003.html"
        },
        "fund:006429": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006429.html"
        },
        "fund:001028": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001028.html"
        },
        "fund:005630": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
        },
        "fund:050004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050004.html"
        },
        "fund:001156": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
        },
        "fund:040001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040001.html"
        },
        "fund:360011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
        },
        "fund:004476": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004476.html"
        },
        "fund:003516": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003516.html"
        },
        "fund:487021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
        },
        "fund:690005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690005.html"
        },
        "fund:006266": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006266.html"
        },
        "fund:005596": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005596.html"
        },
        "fund:690001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
        },
        "fund:004905": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
        },
        "fund:000993": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
        },
        "fund:090003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090003.html"
        },
        "fund:530003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
        },
        "fund:370024": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370024.html"
        },
        "fund:000824": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
        },
        "fund:000727": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
        },
        "fund:006259": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006259.html"
        },
        "fund:090009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090009.html"
        },
        "fund:001313": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001313.html"
        },
        "fund:100020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100020.html"
        },
        "fund:000960": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000960.html"
        },
        "fund:020015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020015.html"
        },
        "fund:001163": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
        },
        "fund:006299": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006299.html"
        },
        "fund:005041": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
        },
        "fund:001112": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001112.html"
        },
        "fund:690007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690007.html"
        },
        "fund:004394": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
        },
        "fund:004119": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
        },
        "fund:288002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
        },
        "fund:001236": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001236.html"
        },
        "fund:020005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020005.html"
        },
        "fund:006250": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006250.html"
        },
        "fund:590006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590006.html"
        },
        "fund:006243": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006243.html"
        },
        "fund:001222": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001222.html"
        },
        "fund:630016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
        },
        "fund:001215": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
        },
        "fund:320012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320012.html"
        },
        "fund:660005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
        },
        "fund:378010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
        },
        "fund:410001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
        },
        "fund:004698": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004698.html"
        },
        "fund:000963": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000963.html"
        },
        "fund:240001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240001.html"
        },
        "fund:660001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660001.html"
        },
        "fund:470008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470008.html"
        },
        "fund:630010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630010.html"
        },
        "fund:005911": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005911.html"
        },
        "fund:000849": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
        },
        "fund:020010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020010.html"
        },
        "fund:005544": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005544.html"
        },
        "fund:260108": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260108.html"
        },
        "fund:005680": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
        },
        "fund:001043": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001043.html"
        },
        "fund:460005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
        },
        "fund:320006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320006.html"
        },
        "fund:320022": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320022.html"
        },
        "fund:240009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240009.html"
        },
        "fund:070006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070006.html"
        },
        "fund:100029": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100029.html"
        },
        "fund:040005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040005.html"
        },
        "fund:398011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398011.html"
        },
        "fund:005927": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005927.html"
        },
        "fund:000711": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
        },
        "fund:630015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630015.html"
        },
        "fund:003745": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003745.html"
        },
        "fund:000924": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
        },
        "fund:530011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530011.html"
        },
        "fund:005402": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005402.html"
        },
        "fund:340008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340008.html"
        },
        "fund:003984": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003984.html"
        },
        "fund:379010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
        },
        "fund:270005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270005.html"
        },
        "fund:006555": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006555.html"
        },
        "fund:100055": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100055.html"
        },
        "fund:457001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_457001.html"
        },
        "fund:501018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
        },
        "fund:000934": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000934.html"
        },
        "fund:006282": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006282.html"
        },
        "fund:005534": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005534.html"
        },
        "fund:004788": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004788.html"
        },
        "fund:501059": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501059.html"
        },
        "fund:006034": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006034.html"
        },
        "fund:006165": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006165.html"
        },
        "fund:090010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090010.html"
        },
        "fund:006341": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006341.html"
        },
        "fund:501057": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501057.html"
        },
        "fund:512890": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512890.html"
        },
        "fund:512220": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512220.html"
        },
        "fund:513800": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513800.html"
        },
        "fund:512770": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
        },
        "fund:510180": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
        },
        "fund:512600": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512600.html"
        },
        "fund:630007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630007.html"
        },
        "fund:005273": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005273.html"
        },
        "fund:001257": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001257.html"
        },
        "fund:630009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630009.html"
        },
        "fund:006150": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006150.html"
        },
        "fund:005121": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
        },
        "fund:000973": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000973.html"
        },
        "fund:100018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100018.html"
        },
        "fund:005301": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005301.html"
        },
        "fund:320021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320021.html"
        },
        "fund:470058": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470058.html"
        },
        "fund:100035": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100035.html"
        },
        "fund:240003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240003.html"
        },
        "fund:320004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320004.html"
        },
        "fund:240012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240012.html"
        },
        "fund:050011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050011.html"
        },
        "fund:050111": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050111.html"
        },
        "fund:485107": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
        },
        "fund:530017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530017.html"
        },
        "fund:530020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530020.html"
        },
        "fund:090002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090002.html"
        },
        "fund:070005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070005.html"
        },
        "fund:040009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040009.html"
        },
        "fund:400027": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400027.html"
        },
        "fund:485105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
        },
        "fund:070015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070015.html"
        },
        "fund:288102": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288102.html"
        },
        "fund:501226": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501226.html"
        },
        "fund:561980": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561980.html"
        },
        "fund:018876": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018876.html"
        },
        "fund:018504": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
        },
        "fund:016668": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016668.html"
        },
        "fund:017828": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017828.html"
        },
        "fund:017490": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
        },
        "fund:014727": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014727.html"
        },
        "fund:017488": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017488.html"
        },
        "fund:017746": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017746.html"
        },
        "fund:019071": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
        },
        "fund:588290": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588290.html"
        },
        "fund:016701": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016701.html"
        },
        "fund:016500": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016500.html"
        },
        "fund:016558": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
        },
        "fund:563010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563010.html"
        },
        "fund:014854": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014854.html"
        },
        "fund:014915": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014915.html"
        },
        "fund:018411": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018411.html"
        },
        "fund:014736": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014736.html"
        },
        "fund:018300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018300.html"
        },
        "fund:013107": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013107.html"
        },
        "fund:017573": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
        },
        "fund:014341": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014341.html"
        },
        "fund:017075": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
        },
        "fund:017644": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017644.html"
        },
        "fund:588260": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
        },
        "fund:013721": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013721.html"
        },
        "fund:017960": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017960.html"
        },
        "fund:588030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588030.html"
        },
        "fund:017744": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017744.html"
        },
        "fund:016729": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016729.html"
        },
        "fund:018294": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018294.html"
        },
        "fund:013369": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013369.html"
        },
        "fund:017192": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017192.html"
        },
        "fund:018167": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
        },
        "fund:015096": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015096.html"
        },
        "fund:018325": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018325.html"
        },
        "fund:018194": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
        },
        "fund:016507": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016507.html"
        },
        "fund:014807": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014807.html"
        },
        "fund:501099": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
        },
        "fund:014191": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014191.html"
        },
        "fund:013238": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013238.html"
        },
        "fund:510050": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510050.html"
        },
        "fund:510500": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
        },
        "fund:563300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563300.html"
        },
        "fund:512170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
        },
        "fund:512800": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
        },
        "fund:512200": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512200.html"
        },
        "fund:512660": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512660.html"
        },
        "fund:561170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561170.html"
        },
        "fund:562510": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562510.html"
        },
        "fund:512450": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
        },
        "fund:512580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512580.html"
        },
        "fund:512070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
        },
        "fund:005613": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
        },
        "fund:005676": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005676.html"
        },
        "fund:006381": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006381.html"
        },
        "fund:006479": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006479.html"
        },
        "fund:012870": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012870.html"
        },
        "fund:013171": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013171.html"
        },
        "fund:013172": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013172.html"
        },
        "fund:013309": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013309.html"
        },
        "fund:013402": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013402.html"
        },
        "fund:013945": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013945.html"
        },
        "fund:014425": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014425.html"
        },
        "fund:014438": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014438.html"
        },
        "fund:014982": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014982.html"
        },
        "fund:015283": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015283.html"
        },
        "fund:015300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015300.html"
        },
        "fund:015310": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015310.html"
        },
        "fund:015311": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
        },
        "fund:016278": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016278.html"
        },
        "fund:016533": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016533.html"
        },
        "fund:017030": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017030.html"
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
        "fund:018432": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018432.html"
        },
        "fund:018433": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018433.html"
        },
        "fund:018476": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018476.html"
        },
        "fund:018578": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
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
        "fund:019102": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019102.html"
        },
        "fund:019118": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019118.html"
        },
        "fund:019173": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
        },
        "fund:019442": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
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
        "fund:019525": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019525.html"
        },
        "fund:019548": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019548.html"
        },
        "fund:019670": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019670.html"
        },
        "fund:019671": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
        },
        "fund:019736": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019736.html"
        },
        "fund:020515": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020515.html"
        },
        "fund:020516": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020516.html"
        },
        "fund:020622": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020622.html"
        },
        "fund:020635": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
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
        "fund:021053": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
        },
        "fund:021189": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021189.html"
        },
        "fund:021190": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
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
        "fund:021633": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021633.html"
        },
        "fund:021634": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021634.html"
        },
        "fund:021778": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021778.html"
        },
        "fund:022005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022005.html"
        },
        "fund:022122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022122.html"
        },
        "fund:022325": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022325.html"
        },
        "fund:022326": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
        },
        "fund:022525": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022525.html"
        },
        "fund:022680": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022680.html"
        },
        "fund:023073": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023073.html"
        },
        "fund:023242": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023242.html"
        },
        "fund:023763": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023763.html"
        },
        "fund:024056": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024056.html"
        },
        "fund:024149": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024149.html"
        },
        "fund:024166": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024166.html"
        },
        "fund:024167": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024167.html"
        },
        "fund:024394": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024394.html"
        },
        "fund:025330": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_025330.html"
        },
        "fund:026207": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026207.html"
        },
        "fund:027165": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027165.html"
        },
        "fund:027766": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027766.html"
        },
        "fund:510900": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510900.html"
        },
        "fund:513000": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513000.html"
        },
        "fund:513010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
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
        "fund:513140": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513140.html"
        },
        "fund:513210": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
        },
        "fund:513280": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513280.html"
        },
        "fund:513330": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513330.html"
        },
        "fund:513350": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513350.html"
        },
        "fund:513380": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
        },
        "fund:513520": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513520.html"
        },
        "fund:513580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
        },
        "fund:520520": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
        },
        "fund:520570": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520570.html"
        },
        "fund:520580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520580.html"
        },
        "fund:520590": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520590.html"
        },
        "fund:520830": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520830.html"
        },
        "fund:520870": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520870.html"
        },
        "fund:520920": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520920.html"
        },
        "fund:539003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539003.html"
        },
        "fund:017641": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
        },
        "fund:513650": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
        },
        "fund:040046": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040046.html"
        },
        "fund:000834": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
        },
        "fund:015299": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
        },
        "fund:016055": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
        },
        "fund:016452": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
        },
        "fund:019172": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019172.html"
        },
        "fund:019547": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019547.html"
        },
        "fund:019441": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019441.html"
        },
        "fund:017894": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
        },
        "fund:017436": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
        },
        "fund:513110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
        },
        "fund:513290": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
        },
        "fund:519981": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519981.html"
        },
        "fund:513850": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
        },
        "fund:005994": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
        },
        "fund:001050": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
        },
        "fund:004945": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004945.html"
        },
        "fund:006214": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
        },
        "fund:310318": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310318.html"
        },
        "fund:001015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
        },
        "fund:005313": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005313.html"
        },
        "fund:005561": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
        },
        "fund:410008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
        },
        "fund:310398": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310398.html"
        },
        "fund:006248": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006248.html"
        }
      },
      "navUpdated": 0,
      "navWarnings": {},
      "returnsUpdated": 1249,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T21:09:57+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:001323": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001323.html"
          },
          "fund:005094": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005094.html"
          },
          "fund:000940": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
          },
          "fund:005851": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005851.html"
          },
          "fund:001018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001018.html"
          },
          "fund:100039": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100039.html"
          },
          "fund:660015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660015.html"
          },
          "fund:005161": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005161.html"
          },
          "fund:001208": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001208.html"
          },
          "fund:006195": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006195.html"
          },
          "fund:006502": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006502.html"
          },
          "fund:005660": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
          },
          "fund:005310": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005310.html"
          },
          "fund:005729": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005729.html"
          },
          "fund:004320": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004320.html"
          },
          "fund:470009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470009.html"
          },
          "fund:501046": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501046.html"
          },
          "fund:090019": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090019.html"
          },
          "fund:671030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_671030.html"
          },
          "fund:005914": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005914.html"
          },
          "fund:005819": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
          },
          "fund:001144": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001144.html"
          },
          "fund:000969": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000969.html"
          },
          "fund:006567": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006567.html"
          },
          "fund:001170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
          },
          "fund:006100": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006100.html"
          },
          "fund:004475": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004475.html"
          },
          "fund:090007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090007.html"
          },
          "fund:001072": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
          },
          "fund:003853": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003853.html"
          },
          "fund:006265": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006265.html"
          },
          "fund:005119": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005119.html"
          },
          "fund:700003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700003.html"
          },
          "fund:004616": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004616.html"
          },
          "fund:005299": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005299.html"
          },
          "fund:020018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020018.html"
          },
          "fund:004448": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004448.html"
          },
          "fund:004958": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
          },
          "fund:270028": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270028.html"
          },
          "fund:006522": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006522.html"
          },
          "fund:310358": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310358.html"
          },
          "fund:004390": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
          },
          "fund:005550": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005550.html"
          },
          "fund:320003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320003.html"
          },
          "fund:000828": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000828.html"
          },
          "fund:481015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
          },
          "fund:000756": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
          },
          "fund:673141": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
          },
          "fund:070027": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070027.html"
          },
          "fund:000717": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
          },
          "fund:001103": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
          },
          "fund:000739": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
          },
          "fund:005576": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005576.html"
          },
          "fund:004890": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004890.html"
          },
          "fund:004818": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
          },
          "fund:006314": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006314.html"
          },
          "fund:501075": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
          },
          "fund:240011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
          },
          "fund:004138": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
          },
          "fund:375010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_375010.html"
          },
          "fund:004450": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004450.html"
          },
          "fund:001302": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001302.html"
          },
          "fund:001008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
          },
          "fund:001244": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
          },
          "fund:952004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_952004.html"
          },
          "fund:004674": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004674.html"
          },
          "fund:580009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
          },
          "fund:004707": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004707.html"
          },
          "fund:004393": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004393.html"
          },
          "fund:090004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090004.html"
          },
          "fund:005794": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005794.html"
          },
          "fund:005472": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005472.html"
          },
          "fund:005876": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005876.html"
          },
          "fund:005741": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005741.html"
          },
          "fund:006392": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006392.html"
          },
          "fund:005001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005001.html"
          },
          "fund:005251": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005251.html"
          },
          "fund:004666": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004666.html"
          },
          "fund:005668": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
          },
          "fund:005669": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005669.html"
          },
          "fund:001186": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
          },
          "fund:001188": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
          },
          "fund:005128": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005128.html"
          },
          "fund:240002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240002.html"
          },
          "fund:450001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
          },
          "fund:000991": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000991.html"
          },
          "fund:005810": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005810.html"
          },
          "fund:001039": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001039.html"
          },
          "fund:501078": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501078.html"
          },
          "fund:006274": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006274.html"
          },
          "fund:006580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006580.html"
          },
          "fund:001105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
          },
          "fund:360016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
          },
          "fund:005136": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005136.html"
          },
          "fund:481010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481010.html"
          },
          "fund:320015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
          },
          "fund:006257": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006257.html"
          },
          "fund:590003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590003.html"
          },
          "fund:004148": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004148.html"
          },
          "fund:004075": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004075.html"
          },
          "fund:450002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450002.html"
          },
          "fund:006348": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006348.html"
          },
          "fund:260115": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260115.html"
          },
          "fund:080005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080005.html"
          },
          "fund:006430": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006430.html"
          },
          "fund:006122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006122.html"
          },
          "fund:001060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
          },
          "fund:000965": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000965.html"
          },
          "fund:070002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070002.html"
          },
          "fund:005176": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
          },
          "fund:005616": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005616.html"
          },
          "fund:005682": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005682.html"
          },
          "fund:006013": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
          },
          "fund:100016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100016.html"
          },
          "fund:257030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257030.html"
          },
          "fund:005955": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005955.html"
          },
          "fund:240004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240004.html"
          },
          "fund:570001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_570001.html"
          },
          "fund:005090": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
          },
          "fund:481017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
          },
          "fund:005743": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005743.html"
          },
          "fund:005840": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
          },
          "fund:040035": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040035.html"
          },
          "fund:240017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
          },
          "fund:006603": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006603.html"
          },
          "fund:003839": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003839.html"
          },
          "fund:673010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673010.html"
          },
          "fund:004355": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004355.html"
          },
          "fund:005826": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005826.html"
          },
          "fund:005225": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005225.html"
          },
          "fund:000967": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000967.html"
          },
          "fund:000916": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000916.html"
          },
          "fund:540007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
          },
          "fund:000928": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000928.html"
          },
          "fund:580008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580008.html"
          },
          "fund:006132": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006132.html"
          },
          "fund:377010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
          },
          "fund:006002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006002.html"
          },
          "fund:270002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270002.html"
          },
          "fund:005732": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005732.html"
          },
          "fund:040008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040008.html"
          },
          "fund:000714": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000714.html"
          },
          "fund:001256": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001256.html"
          },
          "fund:005904": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005904.html"
          },
          "fund:070003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070003.html"
          },
          "fund:006429": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006429.html"
          },
          "fund:001028": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001028.html"
          },
          "fund:005630": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
          },
          "fund:050004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050004.html"
          },
          "fund:001156": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
          },
          "fund:040001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040001.html"
          },
          "fund:360011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
          },
          "fund:004476": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004476.html"
          },
          "fund:003516": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003516.html"
          },
          "fund:487021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
          },
          "fund:690005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690005.html"
          },
          "fund:006266": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006266.html"
          },
          "fund:005596": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005596.html"
          },
          "fund:690001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
          },
          "fund:004905": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
          },
          "fund:000993": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
          },
          "fund:090003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090003.html"
          },
          "fund:530003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
          },
          "fund:370024": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370024.html"
          },
          "fund:000824": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
          },
          "fund:000727": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
          },
          "fund:006259": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006259.html"
          },
          "fund:090009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090009.html"
          },
          "fund:001313": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001313.html"
          },
          "fund:100020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100020.html"
          },
          "fund:000960": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000960.html"
          },
          "fund:020015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020015.html"
          },
          "fund:001163": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
          },
          "fund:006299": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006299.html"
          },
          "fund:005041": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
          },
          "fund:001112": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001112.html"
          },
          "fund:690007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690007.html"
          },
          "fund:004394": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
          },
          "fund:004119": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
          },
          "fund:288002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
          },
          "fund:001236": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001236.html"
          },
          "fund:020005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020005.html"
          },
          "fund:006250": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006250.html"
          },
          "fund:590006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590006.html"
          },
          "fund:006243": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006243.html"
          },
          "fund:001222": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001222.html"
          },
          "fund:630016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
          },
          "fund:001215": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
          },
          "fund:320012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320012.html"
          },
          "fund:660005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
          },
          "fund:378010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
          },
          "fund:410001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
          },
          "fund:004698": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004698.html"
          },
          "fund:000963": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000963.html"
          },
          "fund:240001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240001.html"
          },
          "fund:660001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660001.html"
          },
          "fund:470008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470008.html"
          },
          "fund:630010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630010.html"
          },
          "fund:005911": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005911.html"
          },
          "fund:000849": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
          },
          "fund:020010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020010.html"
          },
          "fund:005544": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005544.html"
          },
          "fund:260108": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260108.html"
          },
          "fund:005680": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
          },
          "fund:001043": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001043.html"
          },
          "fund:460005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
          },
          "fund:320006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320006.html"
          },
          "fund:320022": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320022.html"
          },
          "fund:240009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240009.html"
          },
          "fund:070006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070006.html"
          },
          "fund:100029": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100029.html"
          },
          "fund:040005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040005.html"
          },
          "fund:398011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398011.html"
          },
          "fund:005927": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005927.html"
          },
          "fund:000711": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
          },
          "fund:630015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630015.html"
          },
          "fund:003745": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003745.html"
          },
          "fund:000924": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
          },
          "fund:530011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530011.html"
          },
          "fund:005402": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005402.html"
          },
          "fund:340008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340008.html"
          },
          "fund:003984": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003984.html"
          },
          "fund:379010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
          },
          "fund:270005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270005.html"
          },
          "fund:006555": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006555.html"
          },
          "fund:100055": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100055.html"
          },
          "fund:457001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_457001.html"
          },
          "fund:501018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
          },
          "fund:000934": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000934.html"
          },
          "fund:006282": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006282.html"
          },
          "fund:005534": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005534.html"
          },
          "fund:004788": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004788.html"
          },
          "fund:501059": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501059.html"
          },
          "fund:006034": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006034.html"
          },
          "fund:006165": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006165.html"
          },
          "fund:090010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090010.html"
          },
          "fund:006341": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006341.html"
          },
          "fund:501057": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501057.html"
          },
          "fund:512890": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512890.html"
          },
          "fund:512220": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512220.html"
          },
          "fund:513800": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513800.html"
          },
          "fund:512770": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
          },
          "fund:510180": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
          },
          "fund:512600": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512600.html"
          },
          "fund:630007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630007.html"
          },
          "fund:005273": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005273.html"
          },
          "fund:001257": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001257.html"
          },
          "fund:630009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630009.html"
          },
          "fund:006150": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006150.html"
          },
          "fund:005121": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
          },
          "fund:000973": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000973.html"
          },
          "fund:100018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100018.html"
          },
          "fund:005301": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005301.html"
          },
          "fund:320021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320021.html"
          },
          "fund:470058": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470058.html"
          },
          "fund:100035": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100035.html"
          },
          "fund:240003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240003.html"
          },
          "fund:320004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320004.html"
          },
          "fund:240012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240012.html"
          },
          "fund:050011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050011.html"
          },
          "fund:050111": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050111.html"
          },
          "fund:485107": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
          },
          "fund:530017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530017.html"
          },
          "fund:530020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530020.html"
          },
          "fund:090002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090002.html"
          },
          "fund:070005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070005.html"
          },
          "fund:040009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040009.html"
          },
          "fund:400027": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_400027.html"
          },
          "fund:485105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
          },
          "fund:070015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070015.html"
          },
          "fund:288102": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288102.html"
          },
          "fund:501226": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501226.html"
          },
          "fund:561980": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561980.html"
          },
          "fund:018876": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018876.html"
          },
          "fund:018504": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
          },
          "fund:016668": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016668.html"
          },
          "fund:017828": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017828.html"
          },
          "fund:017490": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
          },
          "fund:014727": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014727.html"
          },
          "fund:017488": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017488.html"
          },
          "fund:017746": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017746.html"
          },
          "fund:019071": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
          },
          "fund:588290": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588290.html"
          },
          "fund:016701": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016701.html"
          },
          "fund:016500": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016500.html"
          },
          "fund:016558": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
          },
          "fund:563010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563010.html"
          },
          "fund:014854": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014854.html"
          },
          "fund:014915": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014915.html"
          },
          "fund:018411": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018411.html"
          },
          "fund:014736": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014736.html"
          },
          "fund:018300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018300.html"
          },
          "fund:013107": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013107.html"
          },
          "fund:017573": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
          },
          "fund:014341": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014341.html"
          },
          "fund:017075": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
          },
          "fund:017644": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017644.html"
          },
          "fund:588260": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
          },
          "fund:013721": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013721.html"
          },
          "fund:017960": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017960.html"
          },
          "fund:588030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588030.html"
          },
          "fund:017744": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017744.html"
          },
          "fund:016729": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016729.html"
          },
          "fund:018294": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018294.html"
          },
          "fund:013369": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013369.html"
          },
          "fund:017192": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017192.html"
          },
          "fund:018167": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
          },
          "fund:015096": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015096.html"
          },
          "fund:018325": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018325.html"
          },
          "fund:018194": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
          },
          "fund:016507": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016507.html"
          },
          "fund:014807": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014807.html"
          },
          "fund:501099": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
          },
          "fund:014191": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014191.html"
          },
          "fund:013238": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013238.html"
          },
          "fund:510050": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510050.html"
          },
          "fund:510500": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
          },
          "fund:563300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_563300.html"
          },
          "fund:512170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
          },
          "fund:512800": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
          },
          "fund:512200": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512200.html"
          },
          "fund:512660": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512660.html"
          },
          "fund:561170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561170.html"
          },
          "fund:562510": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562510.html"
          },
          "fund:512450": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
          },
          "fund:512580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512580.html"
          },
          "fund:512070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
          },
          "fund:005613": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
          },
          "fund:005676": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005676.html"
          },
          "fund:006381": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006381.html"
          },
          "fund:006479": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006479.html"
          },
          "fund:012870": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012870.html"
          },
          "fund:013171": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013171.html"
          },
          "fund:013172": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013172.html"
          },
          "fund:013309": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013309.html"
          },
          "fund:013402": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013402.html"
          },
          "fund:013945": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013945.html"
          },
          "fund:014425": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014425.html"
          },
          "fund:014438": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014438.html"
          },
          "fund:014982": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014982.html"
          },
          "fund:015283": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015283.html"
          },
          "fund:015300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015300.html"
          },
          "fund:015310": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015310.html"
          },
          "fund:015311": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
          },
          "fund:016278": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016278.html"
          },
          "fund:016533": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016533.html"
          },
          "fund:017030": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017030.html"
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
          "fund:018432": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018432.html"
          },
          "fund:018433": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018433.html"
          },
          "fund:018476": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018476.html"
          },
          "fund:018578": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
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
          "fund:019102": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019102.html"
          },
          "fund:019118": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019118.html"
          },
          "fund:019173": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
          },
          "fund:019442": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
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
          "fund:019525": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019525.html"
          },
          "fund:019548": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019548.html"
          },
          "fund:019670": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019670.html"
          },
          "fund:019671": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
          },
          "fund:019736": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019736.html"
          },
          "fund:020515": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020515.html"
          },
          "fund:020516": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020516.html"
          },
          "fund:020622": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020622.html"
          },
          "fund:020635": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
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
          "fund:021053": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
          },
          "fund:021189": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021189.html"
          },
          "fund:021190": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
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
          "fund:021633": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021633.html"
          },
          "fund:021634": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021634.html"
          },
          "fund:021778": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021778.html"
          },
          "fund:022005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022005.html"
          },
          "fund:022122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022122.html"
          },
          "fund:022325": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022325.html"
          },
          "fund:022326": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
          },
          "fund:022525": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022525.html"
          },
          "fund:022680": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022680.html"
          },
          "fund:023073": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023073.html"
          },
          "fund:023242": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023242.html"
          },
          "fund:023763": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_023763.html"
          },
          "fund:024056": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024056.html"
          },
          "fund:024149": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024149.html"
          },
          "fund:024166": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024166.html"
          },
          "fund:024167": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024167.html"
          },
          "fund:024394": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_024394.html"
          },
          "fund:025330": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_025330.html"
          },
          "fund:026207": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_026207.html"
          },
          "fund:027165": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027165.html"
          },
          "fund:027766": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_027766.html"
          },
          "fund:510900": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510900.html"
          },
          "fund:513000": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513000.html"
          },
          "fund:513010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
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
          "fund:513140": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513140.html"
          },
          "fund:513210": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
          },
          "fund:513280": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513280.html"
          },
          "fund:513330": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513330.html"
          },
          "fund:513350": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513350.html"
          },
          "fund:513380": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
          },
          "fund:513520": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513520.html"
          },
          "fund:513580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
          },
          "fund:520520": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
          },
          "fund:520570": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520570.html"
          },
          "fund:520580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520580.html"
          },
          "fund:520590": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520590.html"
          },
          "fund:520830": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520830.html"
          },
          "fund:520870": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520870.html"
          },
          "fund:520920": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520920.html"
          },
          "fund:539003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539003.html"
          },
          "fund:017641": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
          },
          "fund:513650": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
          },
          "fund:040046": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_040046.html"
          },
          "fund:000834": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
          },
          "fund:015299": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
          },
          "fund:016055": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
          },
          "fund:016452": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
          },
          "fund:019172": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019172.html"
          },
          "fund:019547": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019547.html"
          },
          "fund:019441": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019441.html"
          },
          "fund:017894": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
          },
          "fund:017436": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
          },
          "fund:513110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
          },
          "fund:513290": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
          },
          "fund:519981": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519981.html"
          },
          "fund:513850": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
          },
          "fund:005994": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
          },
          "fund:001050": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
          },
          "fund:004945": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004945.html"
          },
          "fund:006214": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
          },
          "fund:310318": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310318.html"
          },
          "fund:001015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
          },
          "fund:005313": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005313.html"
          },
          "fund:005561": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
          },
          "fund:410008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
          },
          "fund:310398": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310398.html"
          },
          "fund:006248": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006248.html"
          }
        },
        "navUpdated": 0,
        "navWarnings": {},
        "returnsUpdated": 1249,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:06:47+00:00",
      "asOf": "2026-12-24",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 32.39
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:06:47+00:00",
        "asOf": "2026-12-24",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 32.39
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:01+00:00",
      "exitCode": 0,
      "seconds": 0.1,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:01+00:00",
        "exitCode": 0,
        "seconds": 0.1,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:03+00:00",
      "exitCode": 0,
      "seconds": 1.75,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:03+00:00",
        "exitCode": 0,
        "seconds": 1.75,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:02+00:00",
      "exitCode": 0,
      "seconds": 1.04,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:02+00:00",
        "exitCode": 0,
        "seconds": 1.04,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:12+00:00",
      "exitCode": 0,
      "seconds": 1.91,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:12+00:00",
        "exitCode": 0,
        "seconds": 1.91,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:10+00:00",
      "exitCode": 0,
      "seconds": 9.06,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:10+00:00",
        "exitCode": 0,
        "seconds": 9.06,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-25T21:10:05+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-23"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 4.34
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T21:10:05+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-23"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 4.34
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-25T21:06:14+00:00",
      "mode": "online",
      "records": 798,
      "requested": 1690,
      "failures": {
        "000711": "HTTP Error 403: Forbidden",
        "000714": "HTTP Error 403: Forbidden",
        "000717": "HTTP Error 403: Forbidden",
        "000727": "HTTP Error 403: Forbidden",
        "000729": "HTTP Error 403: Forbidden",
        "000739": "HTTP Error 403: Forbidden",
        "000742": "HTTP Error 403: Forbidden",
        "000751": "HTTP Error 403: Forbidden",
        "000756": "HTTP Error 403: Forbidden",
        "000778": "HTTP Error 403: Forbidden",
        "000803": "HTTP Error 403: Forbidden",
        "000805": "HTTP Error 403: Forbidden",
        "000823": "HTTP Error 403: Forbidden",
        "000824": "HTTP Error 403: Forbidden",
        "000828": "HTTP Error 403: Forbidden",
        "000831": "HTTP Error 403: Forbidden",
        "000834": "HTTP Error 403: Forbidden",
        "000835": "HTTP Error 403: Forbidden",
        "000849": "HTTP Error 403: Forbidden",
        "000866": "HTTP Error 403: Forbidden",
        "000877": "HTTP Error 403: Forbidden",
        "000916": "HTTP Error 403: Forbidden",
        "000924": "HTTP Error 403: Forbidden",
        "000925": "HTTP Error 403: Forbidden",
        "000928": "HTTP Error 403: Forbidden",
        "000934": "HTTP Error 403: Forbidden",
        "000939": "HTTP Error 403: Forbidden",
        "000940": "HTTP Error 403: Forbidden",
        "000960": "HTTP Error 403: Forbidden",
        "000961": "HTTP Error 403: Forbidden",
        "000963": "HTTP Error 403: Forbidden",
        "000965": "HTTP Error 403: Forbidden",
        "000967": "HTTP Error 403: Forbidden",
        "000969": "HTTP Error 403: Forbidden",
        "000970": "HTTP Error 403: Forbidden",
        "000973": "HTTP Error 403: Forbidden",
        "000977": "HTTP Error 403: Forbidden",
        "000979": "HTTP Error 403: Forbidden",
        "000991": "HTTP Error 403: Forbidden",
        "000993": "HTTP Error 403: Forbidden",
        "001001": "HTTP Error 403: Forbidden",
        "001003": "HTTP Error 403: Forbidden",
        "001008": "HTTP Error 403: Forbidden",
        "001009": "HTTP Error 403: Forbidden",
        "001015": "HTTP Error 403: Forbidden",
        "001018": "HTTP Error 403: Forbidden",
        "001028": "HTTP Error 403: Forbidden",
        "001036": "HTTP Error 403: Forbidden",
        "001039": "HTTP Error 403: Forbidden",
        "001043": "HTTP Error 403: Forbidden",
        "001044": "HTTP Error 403: Forbidden",
        "001048": "HTTP Error 403: Forbidden",
        "001050": "HTTP Error 403: Forbidden",
        "001053": "HTTP Error 403: Forbidden",
        "001060": "HTTP Error 403: Forbidden",
        "001070": "HTTP Error 403: Forbidden",
        "001071": "HTTP Error 403: Forbidden",
        "001072": "HTTP Error 403: Forbidden",
        "001074": "HTTP Error 403: Forbidden",
        "001076": "HTTP Error 403: Forbidden",
        "001092": "HTTP Error 403: Forbidden",
        "001103": "HTTP Error 403: Forbidden",
        "001105": "HTTP Error 403: Forbidden",
        "001112": "HTTP Error 403: Forbidden",
        "001117": "HTTP Error 403: Forbidden",
        "001125": "HTTP Error 403: Forbidden",
        "001126": "HTTP Error 403: Forbidden",
        "001144": "HTTP Error 403: Forbidden",
        "001156": "HTTP Error 403: Forbidden",
        "001158": "HTTP Error 403: Forbidden",
        "001163": "HTTP Error 403: Forbidden",
        "001167": "HTTP Error 403: Forbidden",
        "001170": "HTTP Error 403: Forbidden",
        "001171": "HTTP Error 403: Forbidden",
        "001173": "HTTP Error 403: Forbidden",
        "001181": "HTTP Error 403: Forbidden",
        "001182": "HTTP Error 403: Forbidden",
        "001184": "HTTP Error 403: Forbidden",
        "001186": "HTTP Error 403: Forbidden",
        "001188": "HTTP Error 403: Forbidden",
        "001194": "HTTP Error 403: Forbidden",
        "001198": "HTTP Error 403: Forbidden",
        "001208": "HTTP Error 403: Forbidden",
        "001215": "HTTP Error 403: Forbidden",
        "001216": "HTTP Error 403: Forbidden",
        "001222": "HTTP Error 403: Forbidden",
        "001224": "HTTP Error 403: Forbidden",
        "001227": "HTTP Error 403: Forbidden",
        "001236": "HTTP Error 403: Forbidden",
        "001244": "HTTP Error 403: Forbidden",
        "001256": "HTTP Error 403: Forbidden",
        "001257": "HTTP Error 403: Forbidden",
        "001272": "HTTP Error 403: Forbidden",
        "001279": "HTTP Error 403: Forbidden",
        "001287": "HTTP Error 403: Forbidden",
        "001298": "HTTP Error 403: Forbidden",
        "001302": "HTTP Error 403: Forbidden",
        "001313": "HTTP Error 403: Forbidden",
        "001322": "HTTP Error 403: Forbidden",
        "001323": "HTTP Error 403: Forbidden",
        "001728": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "003516": "HTTP Error 403: Forbidden",
        "003593": "HTTP Error 403: Forbidden",
        "003598": "HTTP Error 403: Forbidden",
        "003624": "HTTP Error 403: Forbidden",
        "003745": "HTTP Error 403: Forbidden",
        "003822": "HTTP Error 403: Forbidden",
        "003834": "HTTP Error 403: Forbidden",
        "003839": "HTTP Error 403: Forbidden",
        "003853": "HTTP Error 403: Forbidden",
        "003857": "HTTP Error 403: Forbidden",
        "003882": "HTTP Error 403: Forbidden",
        "003961": "HTTP Error 403: Forbidden",
        "003984": "HTTP Error 403: Forbidden",
        "003986": "HTTP Error 403: Forbidden",
        "004075": "HTTP Error 403: Forbidden",
        "004119": "HTTP Error 403: Forbidden",
        "004138": "HTTP Error 403: Forbidden",
        "004148": "HTTP Error 403: Forbidden",
        "004194": "HTTP Error 403: Forbidden",
        "004206": "HTTP Error 403: Forbidden",
        "004243": "HTTP Error 403: Forbidden",
        "004263": "HTTP Error 403: Forbidden",
        "004320": "HTTP Error 403: Forbidden",
        "004355": "HTTP Error 403: Forbidden",
        "004357": "HTTP Error 403: Forbidden",
        "004374": "HTTP Error 403: Forbidden",
        "004390": "HTTP Error 403: Forbidden",
        "004393": "HTTP Error 403: Forbidden",
        "004394": "HTTP Error 403: Forbidden",
        "004423": "HTTP Error 403: Forbidden",
        "004427": "HTTP Error 403: Forbidden",
        "004448": "HTTP Error 403: Forbidden",
        "004450": "HTTP Error 403: Forbidden",
        "004475": "HTTP Error 403: Forbidden",
        "004476": "HTTP Error 403: Forbidden",
        "004604": "HTTP Error 403: Forbidden",
        "004616": "HTTP Error 403: Forbidden",
        "004640": "HTTP Error 403: Forbidden",
        "004641": "HTTP Error 403: Forbidden",
        "004666": "HTTP Error 403: Forbidden",
        "004674": "HTTP Error 403: Forbidden",
        "004685": "HTTP Error 403: Forbidden",
        "004698": "HTTP Error 403: Forbidden",
        "004707": "HTTP Error 403: Forbidden",
        "004745": "HTTP Error 403: Forbidden",
        "004784": "HTTP Error 403: Forbidden",
        "004788": "HTTP Error 403: Forbidden",
        "004812": "HTTP Error 403: Forbidden",
        "004814": "HTTP Error 403: Forbidden",
        "004818": "HTTP Error 403: Forbidden",
        "004848": "HTTP Error 403: Forbidden",
        "004890": "HTTP Error 403: Forbidden",
        "004905": "HTTP Error 403: Forbidden",
        "004945": "HTTP Error 403: Forbidden",
        "004958": "HTTP Error 403: Forbidden",
        "004986": "HTTP Error 403: Forbidden",
        "005001": "HTTP Error 403: Forbidden",
        "005009": "HTTP Error 403: Forbidden",
        "005041": "HTTP Error 403: Forbidden",
        "005075": "HTTP Error 403: Forbidden",
        "005090": "HTTP Error 403: Forbidden",
        "005094": "HTTP Error 403: Forbidden",
        "005109": "HTTP Error 403: Forbidden",
        "005119": "HTTP Error 403: Forbidden",
        "005121": "HTTP Error 403: Forbidden",
        "005128": "HTTP Error 403: Forbidden",
        "005136": "HTTP Error 403: Forbidden",
        "005161": "HTTP Error 403: Forbidden",
        "005176": "HTTP Error 403: Forbidden",
        "005225": "HTTP Error 403: Forbidden",
        "005244": "HTTP Error 403: Forbidden",
        "005251": "HTTP Error 403: Forbidden",
        "005262": "HTTP Error 403: Forbidden",
        "005267": "HTTP Error 403: Forbidden",
        "005268": "HTTP Error 403: Forbidden",
        "005273": "HTTP Error 403: Forbidden",
        "005299": "HTTP Error 403: Forbidden",
        "005301": "HTTP Error 403: Forbidden",
        "005303": "HTTP Error 403: Forbidden",
        "005310": "HTTP Error 403: Forbidden",
        "005311": "HTTP Error 403: Forbidden",
        "005313": "HTTP Error 403: Forbidden",
        "005399": "HTTP Error 403: Forbidden",
        "005402": "HTTP Error 403: Forbidden",
        "005421": "HTTP Error 403: Forbidden",
        "005457": "HTTP Error 403: Forbidden",
        "005472": "HTTP Error 403: Forbidden",
        "005534": "HTTP Error 403: Forbidden",
        "005544": "HTTP Error 403: Forbidden",
        "005550": "HTTP Error 403: Forbidden",
        "005561": "HTTP Error 403: Forbidden",
        "005576": "HTTP Error 403: Forbidden",
        "005596": "HTTP Error 403: Forbidden",
        "005598": "HTTP Error 403: Forbidden",
        "005613": "HTTP Error 403: Forbidden",
        "005616": "HTTP Error 403: Forbidden",
        "005630": "HTTP Error 403: Forbidden",
        "005634": "HTTP Error 403: Forbidden",
        "005635": "HTTP Error 403: Forbidden",
        "005660": "HTTP Error 403: Forbidden",
        "005668": "HTTP Error 403: Forbidden",
        "005669": "HTTP Error 403: Forbidden",
        "005675": "HTTP Error 403: Forbidden",
        "005676": "HTTP Error 403: Forbidden",
        "005680": "HTTP Error 403: Forbidden",
        "005682": "HTTP Error 403: Forbidden",
        "005698": "HTTP Error 403: Forbidden",
        "005711": "HTTP Error 403: Forbidden",
        "005717": "HTTP Error 403: Forbidden",
        "005729": "HTTP Error 403: Forbidden",
        "005730": "HTTP Error 403: Forbidden",
        "005732": "HTTP Error 403: Forbidden",
        "005738": "HTTP Error 403: Forbidden",
        "005739": "HTTP Error 403: Forbidden",
        "005741": "HTTP Error 403: Forbidden",
        "005742": "HTTP Error 403: Forbidden",
        "005743": "HTTP Error 403: Forbidden",
        "005760": "HTTP Error 403: Forbidden",
        "005777": "HTTP Error 403: Forbidden",
        "005788": "HTTP Error 403: Forbidden",
        "005794": "HTTP Error 403: Forbidden",
        "005805": "HTTP Error 403: Forbidden",
        "005809": "HTTP Error 403: Forbidden",
        "005810": "HTTP Error 403: Forbidden",
        "005819": "HTTP Error 403: Forbidden",
        "005821": "HTTP Error 403: Forbidden",
        "005826": "HTTP Error 403: Forbidden",
        "005840": "HTTP Error 403: Forbidden",
        "005844": "HTTP Error 403: Forbidden",
        "005851": "HTTP Error 403: Forbidden",
        "005875": "HTTP Error 403: Forbidden",
        "005876": "HTTP Error 403: Forbidden",
        "005903": "HTTP Error 403: Forbidden",
        "005904": "HTTP Error 403: Forbidden",
        "005908": "HTTP Error 403: Forbidden",
        "005911": "HTTP Error 403: Forbidden",
        "005914": "HTTP Error 403: Forbidden",
        "005927": "HTTP Error 403: Forbidden",
        "005939": "HTTP Error 403: Forbidden",
        "005955": "HTTP Error 403: Forbidden",
        "005962": "HTTP Error 403: Forbidden",
        "005967": "HTTP Error 403: Forbidden",
        "005968": "HTTP Error 403: Forbidden",
        "005994": "HTTP Error 403: Forbidden",
        "006002": "HTTP Error 403: Forbidden",
        "006013": "HTTP Error 403: Forbidden",
        "006025": "HTTP Error 403: Forbidden",
        "006034": "HTTP Error 403: Forbidden",
        "006048": "HTTP Error 403: Forbidden",
        "006075": "HTTP Error 403: Forbidden",
        "006081": "HTTP Error 403: Forbidden",
        "006100": "HTTP Error 403: Forbidden",
        "006111": "HTTP Error 403: Forbidden",
        "006122": "HTTP Error 403: Forbidden",
        "006128": "HTTP Error 403: Forbidden",
        "006132": "HTTP Error 403: Forbidden",
        "006150": "HTTP Error 403: Forbidden",
        "006154": "HTTP Error 403: Forbidden",
        "006158": "HTTP Error 403: Forbidden",
        "006165": "HTTP Error 403: Forbidden",
        "006195": "HTTP Error 403: Forbidden",
        "006214": "HTTP Error 403: Forbidden",
        "006218": "HTTP Error 403: Forbidden",
        "006243": "HTTP Error 403: Forbidden",
        "006248": "HTTP Error 403: Forbidden",
        "006250": "HTTP Error 403: Forbidden",
        "006257": "HTTP Error 403: Forbidden",
        "006259": "HTTP Error 403: Forbidden",
        "006263": "HTTP Error 403: Forbidden",
        "006265": "HTTP Error 403: Forbidden",
        "006266": "HTTP Error 403: Forbidden",
        "006274": "HTTP Error 403: Forbidden",
        "006281": "HTTP Error 403: Forbidden",
        "006282": "HTTP Error 403: Forbidden",
        "006299": "HTTP Error 403: Forbidden",
        "006308": "HTTP Error 403: Forbidden",
        "006314": "HTTP Error 403: Forbidden",
        "006327": "HTTP Error 403: Forbidden",
        "006328": "HTTP Error 403: Forbidden",
        "006336": "HTTP Error 403: Forbidden",
        "006341": "HTTP Error 403: Forbidden",
        "006348": "HTTP Error 403: Forbidden",
        "006371": "HTTP Error 403: Forbidden",
        "006373": "HTTP Error 403: Forbidden",
        "006381": "HTTP Error 403: Forbidden",
        "006392": "HTTP Error 403: Forbidden",
        "006429": "HTTP Error 403: Forbidden",
        "006430": "HTTP Error 403: Forbidden",
        "006479": "HTTP Error 403: Forbidden",
        "006502": "HTTP Error 403: Forbidden",
        "006522": "HTTP Error 403: Forbidden",
        "006527": "HTTP Error 403: Forbidden",
        "006533": "HTTP Error 403: Forbidden",
        "006551": "HTTP Error 403: Forbidden",
        "006555": "HTTP Error 403: Forbidden",
        "006567": "HTTP Error 403: Forbidden",
        "006580": "HTTP Error 403: Forbidden",
        "006593": "HTTP Error 403: Forbidden",
        "006603": "HTTP Error 403: Forbidden",
        "006608": "HTTP Error 403: Forbidden",
        "012870": "HTTP Error 403: Forbidden",
        "012920": "HTTP Error 403: Forbidden",
        "012979": "HTTP Error 403: Forbidden",
        "012980": "HTTP Error 403: Forbidden",
        "013107": "HTTP Error 403: Forbidden",
        "013127": "HTTP Error 403: Forbidden",
        "013128": "HTTP Error 403: Forbidden",
        "013171": "HTTP Error 403: Forbidden",
        "013172": "HTTP Error 403: Forbidden",
        "013238": "HTTP Error 403: Forbidden",
        "013308": "HTTP Error 403: Forbidden",
        "013309": "HTTP Error 403: Forbidden",
        "013369": "HTTP Error 403: Forbidden",
        "013402": "HTTP Error 403: Forbidden",
        "013403": "HTTP Error 403: Forbidden",
        "013721": "HTTP Error 403: Forbidden",
        "013840": "HTTP Error 403: Forbidden",
        "013945": "HTTP Error 403: Forbidden",
        "014023": "HTTP Error 403: Forbidden",
        "014191": "HTTP Error 403: Forbidden",
        "014341": "HTTP Error 403: Forbidden",
        "014424": "HTTP Error 403: Forbidden",
        "014425": "HTTP Error 403: Forbidden",
        "014438": "HTTP Error 403: Forbidden",
        "014439": "HTTP Error 403: Forbidden",
        "014611": "HTTP Error 403: Forbidden",
        "014727": "HTTP Error 403: Forbidden",
        "014736": "HTTP Error 403: Forbidden",
        "014807": "HTTP Error 403: Forbidden",
        "014854": "HTTP Error 403: Forbidden",
        "014915": "HTTP Error 403: Forbidden",
        "014978": "HTTP Error 403: Forbidden",
        "014982": "HTTP Error 403: Forbidden",
        "015016": "HTTP Error 403: Forbidden",
        "015096": "HTTP Error 403: Forbidden",
        "015282": "HTTP Error 403: Forbidden",
        "015283": "HTTP Error 403: Forbidden",
        "015299": "HTTP Error 403: Forbidden",
        "015300": "HTTP Error 403: Forbidden",
        "015310": "HTTP Error 403: Forbidden",
        "015311": "HTTP Error 403: Forbidden",
        "015368": "HTTP Error 403: Forbidden",
        "015546": "HTTP Error 403: Forbidden",
        "015967": "HTTP Error 403: Forbidden",
        "016055": "HTTP Error 403: Forbidden",
        "016057": "HTTP Error 403: Forbidden",
        "016157": "HTTP Error 403: Forbidden",
        "016237": "HTTP Error 403: Forbidden",
        "016278": "HTTP Error 403: Forbidden",
        "016280": "HTTP Error 403: Forbidden",
        "016370": "HTTP Error 403: Forbidden",
        "016372": "HTTP Error 403: Forbidden",
        "016452": "HTTP Error 403: Forbidden",
        "016453": "HTTP Error 403: Forbidden",
        "016470": "HTTP Error 403: Forbidden",
        "016485": "HTTP Error 403: Forbidden",
        "016500": "HTTP Error 403: Forbidden",
        "016507": "HTTP Error 403: Forbidden",
        "016532": "HTTP Error 403: Forbidden",
        "016533": "HTTP Error 403: Forbidden",
        "016558": "HTTP Error 403: Forbidden",
        "016664": "HTTP Error 403: Forbidden",
        "016668": "HTTP Error 403: Forbidden",
        "016701": "HTTP Error 403: Forbidden",
        "016729": "HTTP Error 403: Forbidden",
        "016970": "HTTP Error 403: Forbidden",
        "016971": "HTTP Error 403: Forbidden",
        "017028": "HTTP Error 403: Forbidden",
        "017030": "HTTP Error 403: Forbidden",
        "017075": "HTTP Error 403: Forbidden",
        "017086": "HTTP Error 403: Forbidden",
        "017091": "HTTP Error 403: Forbidden",
        "017093": "HTTP Error 403: Forbidden",
        "017102": "HTTP Error 403: Forbidden",
        "017192": "HTTP Error 403: Forbidden",
        "017436": "HTTP Error 403: Forbidden",
        "017469": "HTTP Error 403: Forbidden",
        "017488": "HTTP Error 403: Forbidden",
        "017490": "HTTP Error 403: Forbidden",
        "017559": "HTTP Error 403: Forbidden",
        "017573": "HTTP Error 403: Forbidden",
        "017639": "HTTP Error 403: Forbidden",
        "017641": "HTTP Error 403: Forbidden",
        "017644": "HTTP Error 403: Forbidden",
        "017723": "HTTP Error 403: Forbidden",
        "017730": "HTTP Error 403: Forbidden",
        "017737": "HTTP Error 403: Forbidden",
        "017744": "HTTP Error 403: Forbidden",
        "017746": "HTTP Error 403: Forbidden",
        "017794": "HTTP Error 403: Forbidden",
        "017801": "HTTP Error 403: Forbidden",
        "017828": "HTTP Error 403: Forbidden",
        "017894": "HTTP Error 403: Forbidden",
        "017895": "HTTP Error 403: Forbidden",
        "017960": "HTTP Error 403: Forbidden",
        "018000": "HTTP Error 403: Forbidden",
        "018043": "HTTP Error 403: Forbidden",
        "018044": "HTTP Error 403: Forbidden",
        "018064": "HTTP Error 403: Forbidden",
        "018065": "HTTP Error 403: Forbidden",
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
        "022664": "HTTP Error 403: Forbidden",
        "022680": "HTTP Error 403: Forbidden",
        "022681": "HTTP Error 403: Forbidden",
        "023034": "HTTP Error 403: Forbidden",
        "023035": "HTTP Error 403: Forbidden",
        "023073": "HTTP Error 403: Forbidden",
        "023074": "HTTP Error 403: Forbidden",
        "023242": "HTTP Error 403: Forbidden",
        "023243": "HTTP Error 403: Forbidden",
        "023373": "HTTP Error 403: Forbidden",
        "023422": "HTTP Error 403: Forbidden",
        "023763": "HTTP Error 403: Forbidden",
        "023764": "HTTP Error 403: Forbidden",
        "024055": "HTTP Error 403: Forbidden",
        "024056": "HTTP Error 403: Forbidden",
        "024148": "HTTP Error 403: Forbidden",
        "024149": "HTTP Error 403: Forbidden",
        "024166": "HTTP Error 403: Forbidden",
        "024167": "HTTP Error 403: Forbidden",
        "024237": "HTTP Error 403: Forbidden",
        "024393": "HTTP Error 403: Forbidden",
        "024394": "HTTP Error 403: Forbidden",
        "025330": "HTTP Error 403: Forbidden",
        "026206": "HTTP Error 403: Forbidden",
        "026207": "HTTP Error 403: Forbidden",
        "026534": "HTTP Error 403: Forbidden",
        "026535": "HTTP Error 403: Forbidden",
        "027164": "HTTP Error 403: Forbidden",
        "027165": "HTTP Error 403: Forbidden",
        "027765": "HTTP Error 403: Forbidden",
        "027766": "HTTP Error 403: Forbidden",
        "040001": "HTTP Error 403: Forbidden",
        "040002": "HTTP Error 403: Forbidden",
        "040005": "HTTP Error 403: Forbidden",
        "040008": "HTTP Error 403: Forbidden",
        "040009": "HTTP Error 403: Forbidden",
        "040011": "HTTP Error 403: Forbidden",
        "040012": "HTTP Error 403: Forbidden",
        "040015": "HTTP Error 403: Forbidden",
        "040016": "HTTP Error 403: Forbidden",
        "040022": "HTTP Error 403: Forbidden",
        "040025": "HTTP Error 403: Forbidden",
        "040035": "HTTP Error 403: Forbidden",
        "040046": "HTTP Error 403: Forbidden",
        "050001": "HTTP Error 403: Forbidden",
        "050002": "HTTP Error 403: Forbidden",
        "050004": "HTTP Error 403: Forbidden",
        "050009": "HTTP Error 403: Forbidden",
        "050010": "HTTP Error 403: Forbidden",
        "050011": "HTTP Error 403: Forbidden",
        "050021": "HTTP Error 403: Forbidden",
        "050023": "HTTP Error 403: Forbidden",
        "050025": "HTTP Error 403: Forbidden",
        "050111": "HTTP Error 403: Forbidden",
        "070001": "HTTP Error 403: Forbidden",
        "070002": "HTTP Error 403: Forbidden",
        "070003": "HTTP Error 403: Forbidden",
        "070005": "HTTP Error 403: Forbidden",
        "070006": "HTTP Error 403: Forbidden",
        "070010": "HTTP Error 403: Forbidden",
        "070015": "HTTP Error 403: Forbidden",
        "070018": "HTTP Error 403: Forbidden",
        "070019": "HTTP Error 403: Forbidden",
        "070022": "HTTP Error 403: Forbidden",
        "070027": "HTTP Error 403: Forbidden",
        "070032": "HTTP Error 403: Forbidden",
        "080001": "HTTP Error 403: Forbidden",
        "080002": "HTTP Error 403: Forbidden",
        "080005": "HTTP Error 403: Forbidden",
        "080012": "HTTP Error 403: Forbidden",
        "090001": "HTTP Error 403: Forbidden",
        "090002": "HTTP Error 403: Forbidden",
        "090003": "HTTP Error 403: Forbidden",
        "090004": "HTTP Error 403: Forbidden",
        "090007": "HTTP Error 403: Forbidden",
        "090009": "HTTP Error 403: Forbidden",
        "090010": "HTTP Error 403: Forbidden",
        "090013": "HTTP Error 403: Forbidden",
        "090015": "HTTP Error 403: Forbidden",
        "090016": "HTTP Error 403: Forbidden",
        "090018": "HTTP Error 403: Forbidden",
        "090019": "HTTP Error 403: Forbidden",
        "092002": "HTTP Error 403: Forbidden",
        "096001": "HTTP Error 403: Forbidden",
        "100016": "HTTP Error 403: Forbidden",
        "100018": "HTTP Error 403: Forbidden",
        "100020": "HTTP Error 403: Forbidden",
        "100029": "HTTP Error 403: Forbidden",
        "100032": "HTTP Error 403: Forbidden",
        "100035": "HTTP Error 403: Forbidden",
        "100037": "HTTP Error 403: Forbidden",
        "100039": "HTTP Error 403: Forbidden",
        "100051": "HTTP Error 403: Forbidden",
        "100055": "HTTP Error 403: Forbidden",
        "100058": "HTTP Error 403: Forbidden",
        "100060": "HTTP Error 403: Forbidden",
        "100061": "HTTP Error 403: Forbidden",
        "110001": "HTTP Error 403: Forbidden",
        "110002": "HTTP Error 403: Forbidden",
        "110003": "HTTP Error 403: Forbidden",
        "233011": "HTTP Error 403: Forbidden",
        "240001": "HTTP Error 403: Forbidden",
        "240002": "HTTP Error 403: Forbidden",
        "240003": "HTTP Error 403: Forbidden",
        "240004": "HTTP Error 403: Forbidden",
        "240005": "HTTP Error 403: Forbidden",
        "240008": "HTTP Error 403: Forbidden",
        "240009": "HTTP Error 403: Forbidden",
        "240011": "HTTP Error 403: Forbidden",
        "240012": "HTTP Error 403: Forbidden",
        "240016": "HTTP Error 403: Forbidden",
        "240017": "HTTP Error 403: Forbidden",
        "240018": "HTTP Error 403: Forbidden",
        "240020": "HTTP Error 403: Forbidden",
        "240022": "HTTP Error 403: Forbidden",
        "255010": "HTTP Error 403: Forbidden",
        "257010": "HTTP Error 403: Forbidden",
        "257020": "HTTP Error 403: Forbidden",
        "257030": "HTTP Error 403: Forbidden",
        "257070": "HTTP Error 403: Forbidden",
        "260101": "HTTP Error 403: Forbidden",
        "260103": "HTTP Error 403: Forbidden",
        "260108": "HTTP Error 403: Forbidden",
        "260111": "HTTP Error 403: Forbidden",
        "260112": "HTTP Error 403: Forbidden",
        "260115": "HTTP Error 403: Forbidden",
        "260117": "HTTP Error 403: Forbidden",
        "270002": "HTTP Error 403: Forbidden",
        "270005": "HTTP Error 403: Forbidden",
        "270006": "HTTP Error 403: Forbidden",
        "270007": "HTTP Error 403: Forbidden",
        "270021": "HTTP Error 403: Forbidden",
        "270023": "HTTP Error 403: Forbidden",
        "270028": "HTTP Error 403: Forbidden",
        "270042": "HTTP Error 403: Forbidden",
        "288001": "HTTP Error 403: Forbidden",
        "288002": "HTTP Error 403: Forbidden",
        "288102": "HTTP Error 403: Forbidden",
        "290011": "HTTP Error 403: Forbidden",
        "310308": "HTTP Error 403: Forbidden",
        "310318": "HTTP Error 403: Forbidden",
        "310358": "HTTP Error 403: Forbidden",
        "310398": "HTTP Error 403: Forbidden",
        "320001": "HTTP Error 403: Forbidden",
        "320003": "HTTP Error 403: Forbidden",
        "320004": "HTTP Error 403: Forbidden",
        "320005": "HTTP Error 403: Forbidden",
        "320006": "HTTP Error 403: Forbidden",
        "320007": "HTTP Error 403: Forbidden",
        "320010": "HTTP Error 403: Forbidden",
        "320011": "HTTP Error 403: Forbidden",
        "320012": "HTTP Error 403: Forbidden",
        "320015": "HTTP Error 403: Forbidden",
        "320016": "HTTP Error 403: Forbidden",
        "320021": "HTTP Error 403: Forbidden",
        "320022": "HTTP Error 403: Forbidden",
        "340006": "HTTP Error 403: Forbidden",
        "340007": "HTTP Error 403: Forbidden",
        "340008": "HTTP Error 403: Forbidden",
        "340009": "HTTP Error 403: Forbidden",
        "360001": "HTTP Error 403: Forbidden",
        "360006": "HTTP Error 403: Forbidden",
        "360008": "HTTP Error 403: Forbidden",
        "360011": "HTTP Error 403: Forbidden",
        "360012": "HTTP Error 403: Forbidden",
        "360013": "HTTP Error 403: Forbidden",
        "360016": "HTTP Error 403: Forbidden",
        "370024": "HTTP Error 403: Forbidden",
        "370027": "HTTP Error 403: Forbidden",
        "373020": "HTTP Error 403: Forbidden",
        "375010": "HTTP Error 403: Forbidden",
        "377010": "HTTP Error 403: Forbidden",
        "377240": "HTTP Error 403: Forbidden",
        "378010": "HTTP Error 403: Forbidden",
        "379010": "HTTP Error 403: Forbidden",
        "380009": "HTTP Error 403: Forbidden",
        "398001": "HTTP Error 403: Forbidden",
        "398011": "HTTP Error 403: Forbidden",
        "400001": "HTTP Error 403: Forbidden",
        "400003": "HTTP Error 403: Forbidden",
        "400027": "HTTP Error 403: Forbidden",
        "410001": "HTTP Error 403: Forbidden",
        "410007": "HTTP Error 403: Forbidden",
        "410008": "HTTP Error 403: Forbidden",
        "420001": "HTTP Error 403: Forbidden",
        "420003": "HTTP Error 403: Forbidden",
        "420102": "HTTP Error 403: Forbidden",
        "450001": "HTTP Error 403: Forbidden",
        "450002": "HTTP Error 403: Forbidden",
        "450003": "HTTP Error 403: Forbidden",
        "450004": "HTTP Error 403: Forbidden",
        "450005": "HTTP Error 403: Forbidden",
        "450009": "HTTP Error 403: Forbidden",
        "450010": "HTTP Error 403: Forbidden",
        "457001": "HTTP Error 403: Forbidden",
        "460005": "HTTP Error 403: Forbidden",
        "460007": "HTTP Error 403: Forbidden",
        "460009": "HTTP Error 403: Forbidden",
        "470008": "HTTP Error 403: Forbidden",
        "470009": "HTTP Error 403: Forbidden",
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
        "519981": "HTTP Error 403: Forbidden",
        "519995": "HTTP Error 403: Forbidden",
        "519997": "HTTP Error 403: Forbidden",
        "520500": "HTTP Error 403: Forbidden",
        "520520": "HTTP Error 403: Forbidden",
        "520570": "HTTP Error 403: Forbidden",
        "520580": "HTTP Error 403: Forbidden",
        "520590": "HTTP Error 403: Forbidden",
        "520830": "HTTP Error 403: Forbidden",
        "520870": "HTTP Error 403: Forbidden",
        "520920": "HTTP Error 403: Forbidden",
        "530001": "HTTP Error 403: Forbidden",
        "530003": "HTTP Error 403: Forbidden",
        "530006": "HTTP Error 403: Forbidden",
        "530008": "HTTP Error 403: Forbidden",
        "530011": "HTTP Error 403: Forbidden",
        "530012": "HTTP Error 403: Forbidden",
        "530017": "HTTP Error 403: Forbidden",
        "530020": "HTTP Error 403: Forbidden",
        "539001": "HTTP Error 403: Forbidden",
        "539002": "HTTP Error 403: Forbidden",
        "539003": "HTTP Error 403: Forbidden",
        "540006": "HTTP Error 403: Forbidden",
        "540007": "HTTP Error 403: Forbidden",
        "540010": "HTTP Error 403: Forbidden",
        "540012": "HTTP Error 403: Forbidden",
        "550002": "HTTP Error 403: Forbidden",
        "550009": "HTTP Error 403: Forbidden",
        "550015": "HTTP Error 403: Forbidden",
        "561170": "HTTP Error 403: Forbidden",
        "561360": "HTTP Error 403: Forbidden",
        "561980": "HTTP Error 403: Forbidden",
        "562360": "HTTP Error 403: Forbidden",
        "562510": "HTTP Error 403: Forbidden",
        "562660": "HTTP Error 403: Forbidden",
        "563010": "HTTP Error 403: Forbidden",
        "563300": "HTTP Error 403: Forbidden",
        "570001": "HTTP Error 403: Forbidden",
        "570008": "HTTP Error 403: Forbidden",
        "580001": "HTTP Error 403: Forbidden",
        "580008": "HTTP Error 403: Forbidden",
        "580009": "HTTP Error 403: Forbidden",
        "588020": "HTTP Error 403: Forbidden",
        "588030": "HTTP Error 403: Forbidden",
        "588100": "HTTP Error 403: Forbidden",
        "588110": "HTTP Error 403: Forbidden",
        "588120": "HTTP Error 403: Forbidden",
        "588190": "HTTP Error 403: Forbidden",
        "588200": "HTTP Error 403: Forbidden",
        "588220": "HTTP Error 403: Forbidden",
        "588260": "HTTP Error 403: Forbidden",
        "588290": "HTTP Error 403: Forbidden",
        "588460": "HTTP Error 403: Forbidden",
        "590003": "HTTP Error 403: Forbidden",
        "590006": "HTTP Error 403: Forbidden",
        "590009": "HTTP Error 403: Forbidden",
        "610008": "HTTP Error 403: Forbidden",
        "630002": "HTTP Error 403: Forbidden",
        "630007": "HTTP Error 403: Forbidden",
        "630008": "HTTP Error 403: Forbidden",
        "630009": "HTTP Error 403: Forbidden",
        "630010": "HTTP Error 403: Forbidden",
        "630011": "HTTP Error 403: Forbidden",
        "630015": "HTTP Error 403: Forbidden",
        "630016": "HTTP Error 403: Forbidden",
        "660001": "HTTP Error 403: Forbidden",
        "660003": "HTTP Error 403: Forbidden",
        "660004": "HTTP Error 403: Forbidden",
        "660005": "HTTP Error 403: Forbidden",
        "660012": "HTTP Error 403: Forbidden",
        "660015": "HTTP Error 403: Forbidden",
        "671030": "HTTP Error 403: Forbidden",
        "673010": "HTTP Error 403: Forbidden",
        "673060": "HTTP Error 403: Forbidden",
        "673100": "HTTP Error 403: Forbidden",
        "673110": "HTTP Error 403: Forbidden",
        "673141": "HTTP Error 403: Forbidden",
        "675011": "HTTP Error 403: Forbidden",
        "690001": "HTTP Error 403: Forbidden",
        "690002": "HTTP Error 403: Forbidden",
        "690005": "HTTP Error 403: Forbidden",
        "690007": "HTTP Error 403: Forbidden",
        "690011": "HTTP Error 403: Forbidden",
        "700003": "HTTP Error 403: Forbidden",
        "700005": "HTTP Error 403: Forbidden",
        "720001": "HTTP Error 403: Forbidden",
        "720003": "HTTP Error 403: Forbidden",
        "750001": "HTTP Error 403: Forbidden",
        "750002": "HTTP Error 403: Forbidden",
        "952004": "HTTP Error 403: Forbidden"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T21:06:14+00:00",
        "mode": "online",
        "records": 798,
        "requested": 1690,
        "failures": {
          "000711": "HTTP Error 403: Forbidden",
          "000714": "HTTP Error 403: Forbidden",
          "000717": "HTTP Error 403: Forbidden",
          "000727": "HTTP Error 403: Forbidden",
          "000729": "HTTP Error 403: Forbidden",
          "000739": "HTTP Error 403: Forbidden",
          "000742": "HTTP Error 403: Forbidden",
          "000751": "HTTP Error 403: Forbidden",
          "000756": "HTTP Error 403: Forbidden",
          "000778": "HTTP Error 403: Forbidden",
          "000803": "HTTP Error 403: Forbidden",
          "000805": "HTTP Error 403: Forbidden",
          "000823": "HTTP Error 403: Forbidden",
          "000824": "HTTP Error 403: Forbidden",
          "000828": "HTTP Error 403: Forbidden",
          "000831": "HTTP Error 403: Forbidden",
          "000834": "HTTP Error 403: Forbidden",
          "000835": "HTTP Error 403: Forbidden",
          "000849": "HTTP Error 403: Forbidden",
          "000866": "HTTP Error 403: Forbidden",
          "000877": "HTTP Error 403: Forbidden",
          "000916": "HTTP Error 403: Forbidden",
          "000924": "HTTP Error 403: Forbidden",
          "000925": "HTTP Error 403: Forbidden",
          "000928": "HTTP Error 403: Forbidden",
          "000934": "HTTP Error 403: Forbidden",
          "000939": "HTTP Error 403: Forbidden",
          "000940": "HTTP Error 403: Forbidden",
          "000960": "HTTP Error 403: Forbidden",
          "000961": "HTTP Error 403: Forbidden",
          "000963": "HTTP Error 403: Forbidden",
          "000965": "HTTP Error 403: Forbidden",
          "000967": "HTTP Error 403: Forbidden",
          "000969": "HTTP Error 403: Forbidden",
          "000970": "HTTP Error 403: Forbidden",
          "000973": "HTTP Error 403: Forbidden",
          "000977": "HTTP Error 403: Forbidden",
          "000979": "HTTP Error 403: Forbidden",
          "000991": "HTTP Error 403: Forbidden",
          "000993": "HTTP Error 403: Forbidden",
          "001001": "HTTP Error 403: Forbidden",
          "001003": "HTTP Error 403: Forbidden",
          "001008": "HTTP Error 403: Forbidden",
          "001009": "HTTP Error 403: Forbidden",
          "001015": "HTTP Error 403: Forbidden",
          "001018": "HTTP Error 403: Forbidden",
          "001028": "HTTP Error 403: Forbidden",
          "001036": "HTTP Error 403: Forbidden",
          "001039": "HTTP Error 403: Forbidden",
          "001043": "HTTP Error 403: Forbidden",
          "001044": "HTTP Error 403: Forbidden",
          "001048": "HTTP Error 403: Forbidden",
          "001050": "HTTP Error 403: Forbidden",
          "001053": "HTTP Error 403: Forbidden",
          "001060": "HTTP Error 403: Forbidden",
          "001070": "HTTP Error 403: Forbidden",
          "001071": "HTTP Error 403: Forbidden",
          "001072": "HTTP Error 403: Forbidden",
          "001074": "HTTP Error 403: Forbidden",
          "001076": "HTTP Error 403: Forbidden",
          "001092": "HTTP Error 403: Forbidden",
          "001103": "HTTP Error 403: Forbidden",
          "001105": "HTTP Error 403: Forbidden",
          "001112": "HTTP Error 403: Forbidden",
          "001117": "HTTP Error 403: Forbidden",
          "001125": "HTTP Error 403: Forbidden",
          "001126": "HTTP Error 403: Forbidden",
          "001144": "HTTP Error 403: Forbidden",
          "001156": "HTTP Error 403: Forbidden",
          "001158": "HTTP Error 403: Forbidden",
          "001163": "HTTP Error 403: Forbidden",
          "001167": "HTTP Error 403: Forbidden",
          "001170": "HTTP Error 403: Forbidden",
          "001171": "HTTP Error 403: Forbidden",
          "001173": "HTTP Error 403: Forbidden",
          "001181": "HTTP Error 403: Forbidden",
          "001182": "HTTP Error 403: Forbidden",
          "001184": "HTTP Error 403: Forbidden",
          "001186": "HTTP Error 403: Forbidden",
          "001188": "HTTP Error 403: Forbidden",
          "001194": "HTTP Error 403: Forbidden",
          "001198": "HTTP Error 403: Forbidden",
          "001208": "HTTP Error 403: Forbidden",
          "001215": "HTTP Error 403: Forbidden",
          "001216": "HTTP Error 403: Forbidden",
          "001222": "HTTP Error 403: Forbidden",
          "001224": "HTTP Error 403: Forbidden",
          "001227": "HTTP Error 403: Forbidden",
          "001236": "HTTP Error 403: Forbidden",
          "001244": "HTTP Error 403: Forbidden",
          "001256": "HTTP Error 403: Forbidden",
          "001257": "HTTP Error 403: Forbidden",
          "001272": "HTTP Error 403: Forbidden",
          "001279": "HTTP Error 403: Forbidden",
          "001287": "HTTP Error 403: Forbidden",
          "001298": "HTTP Error 403: Forbidden",
          "001302": "HTTP Error 403: Forbidden",
          "001313": "HTTP Error 403: Forbidden",
          "001322": "HTTP Error 403: Forbidden",
          "001323": "HTTP Error 403: Forbidden",
          "001728": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "003516": "HTTP Error 403: Forbidden",
          "003593": "HTTP Error 403: Forbidden",
          "003598": "HTTP Error 403: Forbidden",
          "003624": "HTTP Error 403: Forbidden",
          "003745": "HTTP Error 403: Forbidden",
          "003822": "HTTP Error 403: Forbidden",
          "003834": "HTTP Error 403: Forbidden",
          "003839": "HTTP Error 403: Forbidden",
          "003853": "HTTP Error 403: Forbidden",
          "003857": "HTTP Error 403: Forbidden",
          "003882": "HTTP Error 403: Forbidden",
          "003961": "HTTP Error 403: Forbidden",
          "003984": "HTTP Error 403: Forbidden",
          "003986": "HTTP Error 403: Forbidden",
          "004075": "HTTP Error 403: Forbidden",
          "004119": "HTTP Error 403: Forbidden",
          "004138": "HTTP Error 403: Forbidden",
          "004148": "HTTP Error 403: Forbidden",
          "004194": "HTTP Error 403: Forbidden",
          "004206": "HTTP Error 403: Forbidden",
          "004243": "HTTP Error 403: Forbidden",
          "004263": "HTTP Error 403: Forbidden",
          "004320": "HTTP Error 403: Forbidden",
          "004355": "HTTP Error 403: Forbidden",
          "004357": "HTTP Error 403: Forbidden",
          "004374": "HTTP Error 403: Forbidden",
          "004390": "HTTP Error 403: Forbidden",
          "004393": "HTTP Error 403: Forbidden",
          "004394": "HTTP Error 403: Forbidden",
          "004423": "HTTP Error 403: Forbidden",
          "004427": "HTTP Error 403: Forbidden",
          "004448": "HTTP Error 403: Forbidden",
          "004450": "HTTP Error 403: Forbidden",
          "004475": "HTTP Error 403: Forbidden",
          "004476": "HTTP Error 403: Forbidden",
          "004604": "HTTP Error 403: Forbidden",
          "004616": "HTTP Error 403: Forbidden",
          "004640": "HTTP Error 403: Forbidden",
          "004641": "HTTP Error 403: Forbidden",
          "004666": "HTTP Error 403: Forbidden",
          "004674": "HTTP Error 403: Forbidden",
          "004685": "HTTP Error 403: Forbidden",
          "004698": "HTTP Error 403: Forbidden",
          "004707": "HTTP Error 403: Forbidden",
          "004745": "HTTP Error 403: Forbidden",
          "004784": "HTTP Error 403: Forbidden",
          "004788": "HTTP Error 403: Forbidden",
          "004812": "HTTP Error 403: Forbidden",
          "004814": "HTTP Error 403: Forbidden",
          "004818": "HTTP Error 403: Forbidden",
          "004848": "HTTP Error 403: Forbidden",
          "004890": "HTTP Error 403: Forbidden",
          "004905": "HTTP Error 403: Forbidden",
          "004945": "HTTP Error 403: Forbidden",
          "004958": "HTTP Error 403: Forbidden",
          "004986": "HTTP Error 403: Forbidden",
          "005001": "HTTP Error 403: Forbidden",
          "005009": "HTTP Error 403: Forbidden",
          "005041": "HTTP Error 403: Forbidden",
          "005075": "HTTP Error 403: Forbidden",
          "005090": "HTTP Error 403: Forbidden",
          "005094": "HTTP Error 403: Forbidden",
          "005109": "HTTP Error 403: Forbidden",
          "005119": "HTTP Error 403: Forbidden",
          "005121": "HTTP Error 403: Forbidden",
          "005128": "HTTP Error 403: Forbidden",
          "005136": "HTTP Error 403: Forbidden",
          "005161": "HTTP Error 403: Forbidden",
          "005176": "HTTP Error 403: Forbidden",
          "005225": "HTTP Error 403: Forbidden",
          "005244": "HTTP Error 403: Forbidden",
          "005251": "HTTP Error 403: Forbidden",
          "005262": "HTTP Error 403: Forbidden",
          "005267": "HTTP Error 403: Forbidden",
          "005268": "HTTP Error 403: Forbidden",
          "005273": "HTTP Error 403: Forbidden",
          "005299": "HTTP Error 403: Forbidden",
          "005301": "HTTP Error 403: Forbidden",
          "005303": "HTTP Error 403: Forbidden",
          "005310": "HTTP Error 403: Forbidden",
          "005311": "HTTP Error 403: Forbidden",
          "005313": "HTTP Error 403: Forbidden",
          "005399": "HTTP Error 403: Forbidden",
          "005402": "HTTP Error 403: Forbidden",
          "005421": "HTTP Error 403: Forbidden",
          "005457": "HTTP Error 403: Forbidden",
          "005472": "HTTP Error 403: Forbidden",
          "005534": "HTTP Error 403: Forbidden",
          "005544": "HTTP Error 403: Forbidden",
          "005550": "HTTP Error 403: Forbidden",
          "005561": "HTTP Error 403: Forbidden",
          "005576": "HTTP Error 403: Forbidden",
          "005596": "HTTP Error 403: Forbidden",
          "005598": "HTTP Error 403: Forbidden",
          "005613": "HTTP Error 403: Forbidden",
          "005616": "HTTP Error 403: Forbidden",
          "005630": "HTTP Error 403: Forbidden",
          "005634": "HTTP Error 403: Forbidden",
          "005635": "HTTP Error 403: Forbidden",
          "005660": "HTTP Error 403: Forbidden",
          "005668": "HTTP Error 403: Forbidden",
          "005669": "HTTP Error 403: Forbidden",
          "005675": "HTTP Error 403: Forbidden",
          "005676": "HTTP Error 403: Forbidden",
          "005680": "HTTP Error 403: Forbidden",
          "005682": "HTTP Error 403: Forbidden",
          "005698": "HTTP Error 403: Forbidden",
          "005711": "HTTP Error 403: Forbidden",
          "005717": "HTTP Error 403: Forbidden",
          "005729": "HTTP Error 403: Forbidden",
          "005730": "HTTP Error 403: Forbidden",
          "005732": "HTTP Error 403: Forbidden",
          "005738": "HTTP Error 403: Forbidden",
          "005739": "HTTP Error 403: Forbidden",
          "005741": "HTTP Error 403: Forbidden",
          "005742": "HTTP Error 403: Forbidden",
          "005743": "HTTP Error 403: Forbidden",
          "005760": "HTTP Error 403: Forbidden",
          "005777": "HTTP Error 403: Forbidden",
          "005788": "HTTP Error 403: Forbidden",
          "005794": "HTTP Error 403: Forbidden",
          "005805": "HTTP Error 403: Forbidden",
          "005809": "HTTP Error 403: Forbidden",
          "005810": "HTTP Error 403: Forbidden",
          "005819": "HTTP Error 403: Forbidden",
          "005821": "HTTP Error 403: Forbidden",
          "005826": "HTTP Error 403: Forbidden",
          "005840": "HTTP Error 403: Forbidden",
          "005844": "HTTP Error 403: Forbidden",
          "005851": "HTTP Error 403: Forbidden",
          "005875": "HTTP Error 403: Forbidden",
          "005876": "HTTP Error 403: Forbidden",
          "005903": "HTTP Error 403: Forbidden",
          "005904": "HTTP Error 403: Forbidden",
          "005908": "HTTP Error 403: Forbidden",
          "005911": "HTTP Error 403: Forbidden",
          "005914": "HTTP Error 403: Forbidden",
          "005927": "HTTP Error 403: Forbidden",
          "005939": "HTTP Error 403: Forbidden",
          "005955": "HTTP Error 403: Forbidden",
          "005962": "HTTP Error 403: Forbidden",
          "005967": "HTTP Error 403: Forbidden",
          "005968": "HTTP Error 403: Forbidden",
          "005994": "HTTP Error 403: Forbidden",
          "006002": "HTTP Error 403: Forbidden",
          "006013": "HTTP Error 403: Forbidden",
          "006025": "HTTP Error 403: Forbidden",
          "006034": "HTTP Error 403: Forbidden",
          "006048": "HTTP Error 403: Forbidden",
          "006075": "HTTP Error 403: Forbidden",
          "006081": "HTTP Error 403: Forbidden",
          "006100": "HTTP Error 403: Forbidden",
          "006111": "HTTP Error 403: Forbidden",
          "006122": "HTTP Error 403: Forbidden",
          "006128": "HTTP Error 403: Forbidden",
          "006132": "HTTP Error 403: Forbidden",
          "006150": "HTTP Error 403: Forbidden",
          "006154": "HTTP Error 403: Forbidden",
          "006158": "HTTP Error 403: Forbidden",
          "006165": "HTTP Error 403: Forbidden",
          "006195": "HTTP Error 403: Forbidden",
          "006214": "HTTP Error 403: Forbidden",
          "006218": "HTTP Error 403: Forbidden",
          "006243": "HTTP Error 403: Forbidden",
          "006248": "HTTP Error 403: Forbidden",
          "006250": "HTTP Error 403: Forbidden",
          "006257": "HTTP Error 403: Forbidden",
          "006259": "HTTP Error 403: Forbidden",
          "006263": "HTTP Error 403: Forbidden",
          "006265": "HTTP Error 403: Forbidden",
          "006266": "HTTP Error 403: Forbidden",
          "006274": "HTTP Error 403: Forbidden",
          "006281": "HTTP Error 403: Forbidden",
          "006282": "HTTP Error 403: Forbidden",
          "006299": "HTTP Error 403: Forbidden",
          "006308": "HTTP Error 403: Forbidden",
          "006314": "HTTP Error 403: Forbidden",
          "006327": "HTTP Error 403: Forbidden",
          "006328": "HTTP Error 403: Forbidden",
          "006336": "HTTP Error 403: Forbidden",
          "006341": "HTTP Error 403: Forbidden",
          "006348": "HTTP Error 403: Forbidden",
          "006371": "HTTP Error 403: Forbidden",
          "006373": "HTTP Error 403: Forbidden",
          "006381": "HTTP Error 403: Forbidden",
          "006392": "HTTP Error 403: Forbidden",
          "006429": "HTTP Error 403: Forbidden",
          "006430": "HTTP Error 403: Forbidden",
          "006479": "HTTP Error 403: Forbidden",
          "006502": "HTTP Error 403: Forbidden",
          "006522": "HTTP Error 403: Forbidden",
          "006527": "HTTP Error 403: Forbidden",
          "006533": "HTTP Error 403: Forbidden",
          "006551": "HTTP Error 403: Forbidden",
          "006555": "HTTP Error 403: Forbidden",
          "006567": "HTTP Error 403: Forbidden",
          "006580": "HTTP Error 403: Forbidden",
          "006593": "HTTP Error 403: Forbidden",
          "006603": "HTTP Error 403: Forbidden",
          "006608": "HTTP Error 403: Forbidden",
          "012870": "HTTP Error 403: Forbidden",
          "012920": "HTTP Error 403: Forbidden",
          "012979": "HTTP Error 403: Forbidden",
          "012980": "HTTP Error 403: Forbidden",
          "013107": "HTTP Error 403: Forbidden",
          "013127": "HTTP Error 403: Forbidden",
          "013128": "HTTP Error 403: Forbidden",
          "013171": "HTTP Error 403: Forbidden",
          "013172": "HTTP Error 403: Forbidden",
          "013238": "HTTP Error 403: Forbidden",
          "013308": "HTTP Error 403: Forbidden",
          "013309": "HTTP Error 403: Forbidden",
          "013369": "HTTP Error 403: Forbidden",
          "013402": "HTTP Error 403: Forbidden",
          "013403": "HTTP Error 403: Forbidden",
          "013721": "HTTP Error 403: Forbidden",
          "013840": "HTTP Error 403: Forbidden",
          "013945": "HTTP Error 403: Forbidden",
          "014023": "HTTP Error 403: Forbidden",
          "014191": "HTTP Error 403: Forbidden",
          "014341": "HTTP Error 403: Forbidden",
          "014424": "HTTP Error 403: Forbidden",
          "014425": "HTTP Error 403: Forbidden",
          "014438": "HTTP Error 403: Forbidden",
          "014439": "HTTP Error 403: Forbidden",
          "014611": "HTTP Error 403: Forbidden",
          "014727": "HTTP Error 403: Forbidden",
          "014736": "HTTP Error 403: Forbidden",
          "014807": "HTTP Error 403: Forbidden",
          "014854": "HTTP Error 403: Forbidden",
          "014915": "HTTP Error 403: Forbidden",
          "014978": "HTTP Error 403: Forbidden",
          "014982": "HTTP Error 403: Forbidden",
          "015016": "HTTP Error 403: Forbidden",
          "015096": "HTTP Error 403: Forbidden",
          "015282": "HTTP Error 403: Forbidden",
          "015283": "HTTP Error 403: Forbidden",
          "015299": "HTTP Error 403: Forbidden",
          "015300": "HTTP Error 403: Forbidden",
          "015310": "HTTP Error 403: Forbidden",
          "015311": "HTTP Error 403: Forbidden",
          "015368": "HTTP Error 403: Forbidden",
          "015546": "HTTP Error 403: Forbidden",
          "015967": "HTTP Error 403: Forbidden",
          "016055": "HTTP Error 403: Forbidden",
          "016057": "HTTP Error 403: Forbidden",
          "016157": "HTTP Error 403: Forbidden",
          "016237": "HTTP Error 403: Forbidden",
          "016278": "HTTP Error 403: Forbidden",
          "016280": "HTTP Error 403: Forbidden",
          "016370": "HTTP Error 403: Forbidden",
          "016372": "HTTP Error 403: Forbidden",
          "016452": "HTTP Error 403: Forbidden",
          "016453": "HTTP Error 403: Forbidden",
          "016470": "HTTP Error 403: Forbidden",
          "016485": "HTTP Error 403: Forbidden",
          "016500": "HTTP Error 403: Forbidden",
          "016507": "HTTP Error 403: Forbidden",
          "016532": "HTTP Error 403: Forbidden",
          "016533": "HTTP Error 403: Forbidden",
          "016558": "HTTP Error 403: Forbidden",
          "016664": "HTTP Error 403: Forbidden",
          "016668": "HTTP Error 403: Forbidden",
          "016701": "HTTP Error 403: Forbidden",
          "016729": "HTTP Error 403: Forbidden",
          "016970": "HTTP Error 403: Forbidden",
          "016971": "HTTP Error 403: Forbidden",
          "017028": "HTTP Error 403: Forbidden",
          "017030": "HTTP Error 403: Forbidden",
          "017075": "HTTP Error 403: Forbidden",
          "017086": "HTTP Error 403: Forbidden",
          "017091": "HTTP Error 403: Forbidden",
          "017093": "HTTP Error 403: Forbidden",
          "017102": "HTTP Error 403: Forbidden",
          "017192": "HTTP Error 403: Forbidden",
          "017436": "HTTP Error 403: Forbidden",
          "017469": "HTTP Error 403: Forbidden",
          "017488": "HTTP Error 403: Forbidden",
          "017490": "HTTP Error 403: Forbidden",
          "017559": "HTTP Error 403: Forbidden",
          "017573": "HTTP Error 403: Forbidden",
          "017639": "HTTP Error 403: Forbidden",
          "017641": "HTTP Error 403: Forbidden",
          "017644": "HTTP Error 403: Forbidden",
          "017723": "HTTP Error 403: Forbidden",
          "017730": "HTTP Error 403: Forbidden",
          "017737": "HTTP Error 403: Forbidden",
          "017744": "HTTP Error 403: Forbidden",
          "017746": "HTTP Error 403: Forbidden",
          "017794": "HTTP Error 403: Forbidden",
          "017801": "HTTP Error 403: Forbidden",
          "017828": "HTTP Error 403: Forbidden",
          "017894": "HTTP Error 403: Forbidden",
          "017895": "HTTP Error 403: Forbidden",
          "017960": "HTTP Error 403: Forbidden",
          "018000": "HTTP Error 403: Forbidden",
          "018043": "HTTP Error 403: Forbidden",
          "018044": "HTTP Error 403: Forbidden",
          "018064": "HTTP Error 403: Forbidden",
          "018065": "HTTP Error 403: Forbidden",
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
          "022664": "HTTP Error 403: Forbidden",
          "022680": "HTTP Error 403: Forbidden",
          "022681": "HTTP Error 403: Forbidden",
          "023034": "HTTP Error 403: Forbidden",
          "023035": "HTTP Error 403: Forbidden",
          "023073": "HTTP Error 403: Forbidden",
          "023074": "HTTP Error 403: Forbidden",
          "023242": "HTTP Error 403: Forbidden",
          "023243": "HTTP Error 403: Forbidden",
          "023373": "HTTP Error 403: Forbidden",
          "023422": "HTTP Error 403: Forbidden",
          "023763": "HTTP Error 403: Forbidden",
          "023764": "HTTP Error 403: Forbidden",
          "024055": "HTTP Error 403: Forbidden",
          "024056": "HTTP Error 403: Forbidden",
          "024148": "HTTP Error 403: Forbidden",
          "024149": "HTTP Error 403: Forbidden",
          "024166": "HTTP Error 403: Forbidden",
          "024167": "HTTP Error 403: Forbidden",
          "024237": "HTTP Error 403: Forbidden",
          "024393": "HTTP Error 403: Forbidden",
          "024394": "HTTP Error 403: Forbidden",
          "025330": "HTTP Error 403: Forbidden",
          "026206": "HTTP Error 403: Forbidden",
          "026207": "HTTP Error 403: Forbidden",
          "026534": "HTTP Error 403: Forbidden",
          "026535": "HTTP Error 403: Forbidden",
          "027164": "HTTP Error 403: Forbidden",
          "027165": "HTTP Error 403: Forbidden",
          "027765": "HTTP Error 403: Forbidden",
          "027766": "HTTP Error 403: Forbidden",
          "040001": "HTTP Error 403: Forbidden",
          "040002": "HTTP Error 403: Forbidden",
          "040005": "HTTP Error 403: Forbidden",
          "040008": "HTTP Error 403: Forbidden",
          "040009": "HTTP Error 403: Forbidden",
          "040011": "HTTP Error 403: Forbidden",
          "040012": "HTTP Error 403: Forbidden",
          "040015": "HTTP Error 403: Forbidden",
          "040016": "HTTP Error 403: Forbidden",
          "040022": "HTTP Error 403: Forbidden",
          "040025": "HTTP Error 403: Forbidden",
          "040035": "HTTP Error 403: Forbidden",
          "040046": "HTTP Error 403: Forbidden",
          "050001": "HTTP Error 403: Forbidden",
          "050002": "HTTP Error 403: Forbidden",
          "050004": "HTTP Error 403: Forbidden",
          "050009": "HTTP Error 403: Forbidden",
          "050010": "HTTP Error 403: Forbidden",
          "050011": "HTTP Error 403: Forbidden",
          "050021": "HTTP Error 403: Forbidden",
          "050023": "HTTP Error 403: Forbidden",
          "050025": "HTTP Error 403: Forbidden",
          "050111": "HTTP Error 403: Forbidden",
          "070001": "HTTP Error 403: Forbidden",
          "070002": "HTTP Error 403: Forbidden",
          "070003": "HTTP Error 403: Forbidden",
          "070005": "HTTP Error 403: Forbidden",
          "070006": "HTTP Error 403: Forbidden",
          "070010": "HTTP Error 403: Forbidden",
          "070015": "HTTP Error 403: Forbidden",
          "070018": "HTTP Error 403: Forbidden",
          "070019": "HTTP Error 403: Forbidden",
          "070022": "HTTP Error 403: Forbidden",
          "070027": "HTTP Error 403: Forbidden",
          "070032": "HTTP Error 403: Forbidden",
          "080001": "HTTP Error 403: Forbidden",
          "080002": "HTTP Error 403: Forbidden",
          "080005": "HTTP Error 403: Forbidden",
          "080012": "HTTP Error 403: Forbidden",
          "090001": "HTTP Error 403: Forbidden",
          "090002": "HTTP Error 403: Forbidden",
          "090003": "HTTP Error 403: Forbidden",
          "090004": "HTTP Error 403: Forbidden",
          "090007": "HTTP Error 403: Forbidden",
          "090009": "HTTP Error 403: Forbidden",
          "090010": "HTTP Error 403: Forbidden",
          "090013": "HTTP Error 403: Forbidden",
          "090015": "HTTP Error 403: Forbidden",
          "090016": "HTTP Error 403: Forbidden",
          "090018": "HTTP Error 403: Forbidden",
          "090019": "HTTP Error 403: Forbidden",
          "092002": "HTTP Error 403: Forbidden",
          "096001": "HTTP Error 403: Forbidden",
          "100016": "HTTP Error 403: Forbidden",
          "100018": "HTTP Error 403: Forbidden",
          "100020": "HTTP Error 403: Forbidden",
          "100029": "HTTP Error 403: Forbidden",
          "100032": "HTTP Error 403: Forbidden",
          "100035": "HTTP Error 403: Forbidden",
          "100037": "HTTP Error 403: Forbidden",
          "100039": "HTTP Error 403: Forbidden",
          "100051": "HTTP Error 403: Forbidden",
          "100055": "HTTP Error 403: Forbidden",
          "100058": "HTTP Error 403: Forbidden",
          "100060": "HTTP Error 403: Forbidden",
          "100061": "HTTP Error 403: Forbidden",
          "110001": "HTTP Error 403: Forbidden",
          "110002": "HTTP Error 403: Forbidden",
          "110003": "HTTP Error 403: Forbidden",
          "233011": "HTTP Error 403: Forbidden",
          "240001": "HTTP Error 403: Forbidden",
          "240002": "HTTP Error 403: Forbidden",
          "240003": "HTTP Error 403: Forbidden",
          "240004": "HTTP Error 403: Forbidden",
          "240005": "HTTP Error 403: Forbidden",
          "240008": "HTTP Error 403: Forbidden",
          "240009": "HTTP Error 403: Forbidden",
          "240011": "HTTP Error 403: Forbidden",
          "240012": "HTTP Error 403: Forbidden",
          "240016": "HTTP Error 403: Forbidden",
          "240017": "HTTP Error 403: Forbidden",
          "240018": "HTTP Error 403: Forbidden",
          "240020": "HTTP Error 403: Forbidden",
          "240022": "HTTP Error 403: Forbidden",
          "255010": "HTTP Error 403: Forbidden",
          "257010": "HTTP Error 403: Forbidden",
          "257020": "HTTP Error 403: Forbidden",
          "257030": "HTTP Error 403: Forbidden",
          "257070": "HTTP Error 403: Forbidden",
          "260101": "HTTP Error 403: Forbidden",
          "260103": "HTTP Error 403: Forbidden",
          "260108": "HTTP Error 403: Forbidden",
          "260111": "HTTP Error 403: Forbidden",
          "260112": "HTTP Error 403: Forbidden",
          "260115": "HTTP Error 403: Forbidden",
          "260117": "HTTP Error 403: Forbidden",
          "270002": "HTTP Error 403: Forbidden",
          "270005": "HTTP Error 403: Forbidden",
          "270006": "HTTP Error 403: Forbidden",
          "270007": "HTTP Error 403: Forbidden",
          "270021": "HTTP Error 403: Forbidden",
          "270023": "HTTP Error 403: Forbidden",
          "270028": "HTTP Error 403: Forbidden",
          "270042": "HTTP Error 403: Forbidden",
          "288001": "HTTP Error 403: Forbidden",
          "288002": "HTTP Error 403: Forbidden",
          "288102": "HTTP Error 403: Forbidden",
          "290011": "HTTP Error 403: Forbidden",
          "310308": "HTTP Error 403: Forbidden",
          "310318": "HTTP Error 403: Forbidden",
          "310358": "HTTP Error 403: Forbidden",
          "310398": "HTTP Error 403: Forbidden",
          "320001": "HTTP Error 403: Forbidden",
          "320003": "HTTP Error 403: Forbidden",
          "320004": "HTTP Error 403: Forbidden",
          "320005": "HTTP Error 403: Forbidden",
          "320006": "HTTP Error 403: Forbidden",
          "320007": "HTTP Error 403: Forbidden",
          "320010": "HTTP Error 403: Forbidden",
          "320011": "HTTP Error 403: Forbidden",
          "320012": "HTTP Error 403: Forbidden",
          "320015": "HTTP Error 403: Forbidden",
          "320016": "HTTP Error 403: Forbidden",
          "320021": "HTTP Error 403: Forbidden",
          "320022": "HTTP Error 403: Forbidden",
          "340006": "HTTP Error 403: Forbidden",
          "340007": "HTTP Error 403: Forbidden",
          "340008": "HTTP Error 403: Forbidden",
          "340009": "HTTP Error 403: Forbidden",
          "360001": "HTTP Error 403: Forbidden",
          "360006": "HTTP Error 403: Forbidden",
          "360008": "HTTP Error 403: Forbidden",
          "360011": "HTTP Error 403: Forbidden",
          "360012": "HTTP Error 403: Forbidden",
          "360013": "HTTP Error 403: Forbidden",
          "360016": "HTTP Error 403: Forbidden",
          "370024": "HTTP Error 403: Forbidden",
          "370027": "HTTP Error 403: Forbidden",
          "373020": "HTTP Error 403: Forbidden",
          "375010": "HTTP Error 403: Forbidden",
          "377010": "HTTP Error 403: Forbidden",
          "377240": "HTTP Error 403: Forbidden",
          "378010": "HTTP Error 403: Forbidden",
          "379010": "HTTP Error 403: Forbidden",
          "380009": "HTTP Error 403: Forbidden",
          "398001": "HTTP Error 403: Forbidden",
          "398011": "HTTP Error 403: Forbidden",
          "400001": "HTTP Error 403: Forbidden",
          "400003": "HTTP Error 403: Forbidden",
          "400027": "HTTP Error 403: Forbidden",
          "410001": "HTTP Error 403: Forbidden",
          "410007": "HTTP Error 403: Forbidden",
          "410008": "HTTP Error 403: Forbidden",
          "420001": "HTTP Error 403: Forbidden",
          "420003": "HTTP Error 403: Forbidden",
          "420102": "HTTP Error 403: Forbidden",
          "450001": "HTTP Error 403: Forbidden",
          "450002": "HTTP Error 403: Forbidden",
          "450003": "HTTP Error 403: Forbidden",
          "450004": "HTTP Error 403: Forbidden",
          "450005": "HTTP Error 403: Forbidden",
          "450009": "HTTP Error 403: Forbidden",
          "450010": "HTTP Error 403: Forbidden",
          "457001": "HTTP Error 403: Forbidden",
          "460005": "HTTP Error 403: Forbidden",
          "460007": "HTTP Error 403: Forbidden",
          "460009": "HTTP Error 403: Forbidden",
          "470008": "HTTP Error 403: Forbidden",
          "470009": "HTTP Error 403: Forbidden",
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
          "519981": "HTTP Error 403: Forbidden",
          "519995": "HTTP Error 403: Forbidden",
          "519997": "HTTP Error 403: Forbidden",
          "520500": "HTTP Error 403: Forbidden",
          "520520": "HTTP Error 403: Forbidden",
          "520570": "HTTP Error 403: Forbidden",
          "520580": "HTTP Error 403: Forbidden",
          "520590": "HTTP Error 403: Forbidden",
          "520830": "HTTP Error 403: Forbidden",
          "520870": "HTTP Error 403: Forbidden",
          "520920": "HTTP Error 403: Forbidden",
          "530001": "HTTP Error 403: Forbidden",
          "530003": "HTTP Error 403: Forbidden",
          "530006": "HTTP Error 403: Forbidden",
          "530008": "HTTP Error 403: Forbidden",
          "530011": "HTTP Error 403: Forbidden",
          "530012": "HTTP Error 403: Forbidden",
          "530017": "HTTP Error 403: Forbidden",
          "530020": "HTTP Error 403: Forbidden",
          "539001": "HTTP Error 403: Forbidden",
          "539002": "HTTP Error 403: Forbidden",
          "539003": "HTTP Error 403: Forbidden",
          "540006": "HTTP Error 403: Forbidden",
          "540007": "HTTP Error 403: Forbidden",
          "540010": "HTTP Error 403: Forbidden",
          "540012": "HTTP Error 403: Forbidden",
          "550002": "HTTP Error 403: Forbidden",
          "550009": "HTTP Error 403: Forbidden",
          "550015": "HTTP Error 403: Forbidden",
          "561170": "HTTP Error 403: Forbidden",
          "561360": "HTTP Error 403: Forbidden",
          "561980": "HTTP Error 403: Forbidden",
          "562360": "HTTP Error 403: Forbidden",
          "562510": "HTTP Error 403: Forbidden",
          "562660": "HTTP Error 403: Forbidden",
          "563010": "HTTP Error 403: Forbidden",
          "563300": "HTTP Error 403: Forbidden",
          "570001": "HTTP Error 403: Forbidden",
          "570008": "HTTP Error 403: Forbidden",
          "580001": "HTTP Error 403: Forbidden",
          "580008": "HTTP Error 403: Forbidden",
          "580009": "HTTP Error 403: Forbidden",
          "588020": "HTTP Error 403: Forbidden",
          "588030": "HTTP Error 403: Forbidden",
          "588100": "HTTP Error 403: Forbidden",
          "588110": "HTTP Error 403: Forbidden",
          "588120": "HTTP Error 403: Forbidden",
          "588190": "HTTP Error 403: Forbidden",
          "588200": "HTTP Error 403: Forbidden",
          "588220": "HTTP Error 403: Forbidden",
          "588260": "HTTP Error 403: Forbidden",
          "588290": "HTTP Error 403: Forbidden",
          "588460": "HTTP Error 403: Forbidden",
          "590003": "HTTP Error 403: Forbidden",
          "590006": "HTTP Error 403: Forbidden",
          "590009": "HTTP Error 403: Forbidden",
          "610008": "HTTP Error 403: Forbidden",
          "630002": "HTTP Error 403: Forbidden",
          "630007": "HTTP Error 403: Forbidden",
          "630008": "HTTP Error 403: Forbidden",
          "630009": "HTTP Error 403: Forbidden",
          "630010": "HTTP Error 403: Forbidden",
          "630011": "HTTP Error 403: Forbidden",
          "630015": "HTTP Error 403: Forbidden",
          "630016": "HTTP Error 403: Forbidden",
          "660001": "HTTP Error 403: Forbidden",
          "660003": "HTTP Error 403: Forbidden",
          "660004": "HTTP Error 403: Forbidden",
          "660005": "HTTP Error 403: Forbidden",
          "660012": "HTTP Error 403: Forbidden",
          "660015": "HTTP Error 403: Forbidden",
          "671030": "HTTP Error 403: Forbidden",
          "673010": "HTTP Error 403: Forbidden",
          "673060": "HTTP Error 403: Forbidden",
          "673100": "HTTP Error 403: Forbidden",
          "673110": "HTTP Error 403: Forbidden",
          "673141": "HTTP Error 403: Forbidden",
          "675011": "HTTP Error 403: Forbidden",
          "690001": "HTTP Error 403: Forbidden",
          "690002": "HTTP Error 403: Forbidden",
          "690005": "HTTP Error 403: Forbidden",
          "690007": "HTTP Error 403: Forbidden",
          "690011": "HTTP Error 403: Forbidden",
          "700003": "HTTP Error 403: Forbidden",
          "700005": "HTTP Error 403: Forbidden",
          "720001": "HTTP Error 403: Forbidden",
          "720003": "HTTP Error 403: Forbidden",
          "750001": "HTTP Error 403: Forbidden",
          "750002": "HTTP Error 403: Forbidden",
          "952004": "HTTP Error 403: Forbidden"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:09:59+00:00",
      "exitCode": 0,
      "seconds": 1.53,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:09:59+00:00",
        "exitCode": 0,
        "seconds": 1.53,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:09:57+00:00",
      "exitCode": 0,
      "seconds": 32.97,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:09:57+00:00",
        "exitCode": 0,
        "seconds": 32.97,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:02+00:00",
      "exitCode": 0,
      "seconds": 1.31,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:02+00:00",
        "exitCode": 0,
        "seconds": 1.31,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-25T21:10:02+00:00",
      "exitCode": 1,
      "seconds": 0.54,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-25T21:10:02+00:00",
        "exitCode": 1,
        "seconds": 0.54,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:13+00:00",
      "exitCode": 0,
      "seconds": 0.75,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:13+00:00",
        "exitCode": 0,
        "seconds": 0.75,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-25T21:10:01+00:00",
      "exitCode": 0,
      "seconds": 0.33,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T21:10:01+00:00",
        "exitCode": 0,
        "seconds": 0.33,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-25T21:10:13+00:00"
};
