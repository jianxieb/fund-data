var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:22:21+00:00",
      "asOf": "2026-12-23",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 85.63
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:22:21+00:00",
        "asOf": "2026-12-23",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 85.63
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:21:09+00:00",
      "exitCode": 0,
      "seconds": 14.38,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:21:09+00:00",
        "exitCode": 0,
        "seconds": 14.38,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-25T00:24:35+00:00",
      "exitCode": 0,
      "seconds": 1.44,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-25T00:24:35+00:00",
        "exitCode": 0,
        "seconds": 1.44,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-25T00:24:48+00:00",
      "exitCode": 0,
      "seconds": 0.55,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-25T00:24:48+00:00",
        "exitCode": 0,
        "seconds": 0.55,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:35+00:00",
      "records": 395,
      "asOf": "2026-12-24",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.41
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:35+00:00",
        "records": 395,
        "asOf": "2026-12-24",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.41
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-25T00:24:32+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:519196": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519196.html"
        },
        "fund:001323": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001323.html"
        },
        "fund:000940": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
        },
        "fund:519195": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519195.html"
        },
        "fund:006533": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006533.html"
        },
        "fund:000390": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000390.html"
        },
        "fund:161912": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161912.html"
        },
        "fund:007346": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007346.html"
        },
        "fund:007343": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
        },
        "fund:006976": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006976.html"
        },
        "fund:163415": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
        },
        "fund:519702": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519702.html"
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
        "fund:000534": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
        },
        "fund:000242": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
        },
        "fund:630002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630002.html"
        },
        "fund:005914": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005914.html"
        },
        "fund:005819": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
        },
        "fund:007497": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007497.html"
        },
        "fund:000969": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000969.html"
        },
        "fund:006567": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006567.html"
        },
        "fund:001170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
        },
        "fund:000006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000006.html"
        },
        "fund:000598": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
        },
        "fund:000308": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000308.html"
        },
        "fund:519191": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519191.html"
        },
        "fund:160613": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160613.html"
        },
        "fund:519674": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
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
        "fund:000418": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
        },
        "fund:519644": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519644.html"
        },
        "fund:161132": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161132.html"
        },
        "fund:162201": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162201.html"
        },
        "fund:519185": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
        },
        "fund:000688": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000688.html"
        },
        "fund:020009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
        },
        "fund:001216": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001216.html"
        },
        "fund:519773": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519773.html"
        },
        "fund:006522": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006522.html"
        },
        "fund:519704": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519704.html"
        },
        "fund:006081": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006081.html"
        },
        "fund:166001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166001.html"
        },
        "fund:001117": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001117.html"
        },
        "fund:000165": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000165.html"
        },
        "fund:000663": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000663.html"
        },
        "fund:166020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166020.html"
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
        "fund:006281": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006281.html"
        },
        "fund:006887": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006887.html"
        },
        "fund:121006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121006.html"
        },
        "fund:000756": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
        },
        "fund:519712": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
        },
        "fund:673141": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
        },
        "fund:007146": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007146.html"
        },
        "fund:000717": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
        },
        "fund:001103": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
        },
        "fund:000652": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000652.html"
        },
        "fund:000739": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
        },
        "fund:005809": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005809.html"
        },
        "fund:001198": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001198.html"
        },
        "fund:007777": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007777.html"
        },
        "fund:202027": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202027.html"
        },
        "fund:210002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210002.html"
        },
        "fund:005821": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005821.html"
        },
        "fund:163804": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
        },
        "fund:000805": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
        },
        "fund:000462": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000462.html"
        },
        "fund:000586": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000586.html"
        },
        "fund:110015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110015.html"
        },
        "fund:000011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000011.html"
        },
        "fund:160603": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160603.html"
        },
        "fund:519089": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519089.html"
        },
        "fund:519766": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519766.html"
        },
        "fund:007353": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007353.html"
        },
        "fund:001302": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001302.html"
        },
        "fund:001008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
        },
        "fund:166005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166005.html"
        },
        "fund:005875": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005875.html"
        },
        "fund:000263": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000263.html"
        },
        "fund:519909": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
        },
        "fund:200015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200015.html"
        },
        "fund:001244": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
        },
        "fund:163406": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163406.html"
        },
        "fund:580009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
        },
        "fund:160324": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160324.html"
        },
        "fund:000039": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000039.html"
        },
        "fund:001036": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001036.html"
        },
        "fund:673060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673060.html"
        },
        "fund:005760": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005760.html"
        },
        "fund:005876": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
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
        "fund:550009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550009.html"
        },
        "fund:005668": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
        },
        "fund:000823": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000823.html"
        },
        "fund:001186": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
        },
        "fund:001188": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
        },
        "fund:160133": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160133.html"
        },
        "fund:000601": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
        },
        "fund:000082": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000082.html"
        },
        "fund:000991": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000991.html"
        },
        "fund:000436": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000436.html"
        },
        "fund:169104": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
        },
        "fund:162102": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162102.html"
        },
        "fund:000609": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000609.html"
        },
        "fund:163807": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163807.html"
        },
        "fund:006580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-21",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006580.html"
        },
        "fund:001105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
        },
        "fund:000573": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000573.html"
        },
        "fund:000603": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000603.html"
        },
        "fund:519005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519005.html"
        },
        "fund:000970": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000970.html"
        },
        "fund:000408": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
        },
        "fund:200012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
        },
        "fund:590003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590003.html"
        },
        "fund:007349": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007349.html"
        },
        "fund:202002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
        },
        "fund:206009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206009.html"
        },
        "fund:673110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673110.html"
        },
        "fund:006430": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006430.html"
        },
        "fund:006921": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006921.html"
        },
        "fund:006122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006122.html"
        },
        "fund:000925": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000925.html"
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
        "fund:005682": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005682.html"
        },
        "fund:000939": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000939.html"
        },
        "fund:163411": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163411.html"
        },
        "fund:519029": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519029.html"
        },
        "fund:160106": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160106.html"
        },
        "fund:006013": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
        },
        "fund:750001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750001.html"
        },
        "fund:000219": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000219.html"
        },
        "fund:005777": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005777.html"
        },
        "fund:000778": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000778.html"
        },
        "fund:020023": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020023.html"
        },
        "fund:160605": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160605.html"
        },
        "fund:001272": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001272.html"
        },
        "fund:000173": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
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
        "fund:005840": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
        },
        "fund:110025": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110025.html"
        },
        "fund:001279": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
        },
        "fund:001053": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001053.html"
        },
        "fund:163402": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163402.html"
        },
        "fund:163412": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163412.html"
        },
        "fund:005730": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005730.html"
        },
        "fund:000967": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000967.html"
        },
        "fund:160607": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160607.html"
        },
        "fund:540007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
        },
        "fund:160518": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160518.html"
        },
        "fund:000751": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000751.html"
        },
        "fund:007271": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007271.html"
        },
        "fund:202212": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202212.html"
        },
        "fund:160105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160105.html"
        },
        "fund:001158": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001158.html"
        },
        "fund:000928": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000928.html"
        },
        "fund:000877": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000877.html"
        },
        "fund:006132": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006132.html"
        },
        "fund:210004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210004.html"
        },
        "fund:519979": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519979.html"
        },
        "fund:540006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540006.html"
        },
        "fund:166009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166009.html"
        },
        "fund:005732": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005732.html"
        },
        "fund:005939": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005939.html"
        },
        "fund:001224": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001224.html"
        },
        "fund:000714": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000714.html"
        },
        "fund:217020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217020.html"
        },
        "fund:530006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530006.html"
        },
        "fund:000689": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000689.html"
        },
        "fund:180012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
        },
        "fund:519120": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519120.html"
        },
        "fund:000021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
        },
        "fund:180001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180001.html"
        },
        "fund:519069": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519069.html"
        },
        "fund:001028": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001028.html"
        },
        "fund:001156": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
        },
        "fund:121002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121002.html"
        },
        "fund:202011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
        },
        "fund:000270": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000270.html"
        },
        "fund:166019": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166019.html"
        },
        "fund:007470": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007470.html"
        },
        "fund:000061": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
        },
        "fund:160127": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160127.html"
        },
        "fund:121003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121003.html"
        },
        "fund:206001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206001.html"
        },
        "fund:630011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630011.html"
        },
        "fund:206002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206002.html"
        },
        "fund:000199": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000199.html"
        },
        "fund:690001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
        },
        "fund:005742": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005742.html"
        },
        "fund:530003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
        },
        "fund:004848": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
        },
        "fund:000824": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
        },
        "fund:530012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530012.html"
        },
        "fund:000727": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
        },
        "fund:005805": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005805.html"
        },
        "fund:000584": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000584.html"
        },
        "fund:169101": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
        },
        "fund:000960": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000960.html"
        },
        "fund:519015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519015.html"
        },
        "fund:660004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660004.html"
        },
        "fund:006299": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006299.html"
        },
        "fund:000029": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000029.html"
        },
        "fund:519975": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
        },
        "fund:005738": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005738.html"
        },
        "fund:217010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217010.html"
        },
        "fund:000612": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
        },
        "fund:690007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690007.html"
        },
        "fund:519772": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519772.html"
        },
        "fund:005739": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005739.html"
        },
        "fund:217001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217001.html"
        },
        "fund:213008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213008.html"
        },
        "fund:163417": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163417.html"
        },
        "fund:000729": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000729.html"
        },
        "fund:000831": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000831.html"
        },
        "fund:169102": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169102.html"
        },
        "fund:006243": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006243.html"
        },
        "fund:001222": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001222.html"
        },
        "fund:630016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
        },
        "fund:000001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000001.html"
        },
        "fund:163810": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163810.html"
        },
        "fund:007137": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007137.html"
        },
        "fund:001126": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001126.html"
        },
        "fund:690011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690011.html"
        },
        "fund:660005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
        },
        "fund:007345": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007345.html"
        },
        "fund:005711": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005711.html"
        },
        "fund:000535": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000535.html"
        },
        "fund:000963": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000963.html"
        },
        "fund:160505": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160505.html"
        },
        "fund:006336": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006336.html"
        },
        "fund:006371": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006371.html"
        },
        "fund:163803": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163803.html"
        },
        "fund:121005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121005.html"
        },
        "fund:519670": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519670.html"
        },
        "fund:150103": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_150103.html"
        },
        "fund:180018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180018.html"
        },
        "fund:519150": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519150.html"
        },
        "fund:519018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
        },
        "fund:020010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020010.html"
        },
        "fund:001171": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001171.html"
        },
        "fund:160624": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160624.html"
        },
        "fund:005680": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
        },
        "fund:110022": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110022.html"
        },
        "fund:200001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
        },
        "fund:163302": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163302.html"
        },
        "fund:163110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163110.html"
        },
        "fund:229002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_229002.html"
        },
        "fund:000566": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000566.html"
        },
        "fund:005968": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005968.html"
        },
        "fund:519655": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519655.html"
        },
        "fund:000711": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
        },
        "fund:630015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630015.html"
        },
        "fund:519068": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519068.html"
        },
        "fund:000924": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
        },
        "fund:000452": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000452.html"
        },
        "fund:001298": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001298.html"
        },
        "fund:530011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530011.html"
        },
        "fund:530001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530001.html"
        },
        "fund:007484": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007484.html"
        },
        "fund:006769": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006769.html"
        },
        "fund:213001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
        },
        "fund:006373": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006373.html"
        },
        "fund:007280": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007280.html"
        },
        "fund:160723": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160723.html"
        },
        "fund:539002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539002.html"
        },
        "fund:006282": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006282.html"
        },
        "fund:161129": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161129.html"
        },
        "fund:009108": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009108.html"
        },
        "fund:540012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540012.html"
        },
        "fund:160221": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160221.html"
        },
        "fund:008253": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008253.html"
        },
        "fund:007817": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007817.html"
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
        "fund:519677": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
        },
        "fund:006034": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006034.html"
        },
        "fund:165312": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165312.html"
        },
        "fund:006809": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006809.html"
        },
        "fund:007593": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007593.html"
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
        "fund:000835": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000835.html"
        },
        "fund:217019": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217019.html"
        },
        "fund:006909": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006909.html"
        },
        "fund:007664": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007664.html"
        },
        "fund:000172": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000172.html"
        },
        "fund:160222": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160222.html"
        },
        "fund:161725": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161725.html"
        },
        "fund:161604": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161604.html"
        },
        "fund:515880": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515880.html"
        },
        "fund:515050": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515050.html"
        },
        "fund:513880": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513880.html"
        },
        "fund:159968": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159968.html"
        },
        "fund:159915": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159915.html"
        },
        "fund:000047": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
        },
        "fund:110017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110017.html"
        },
        "fund:002924": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002924.html"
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
        "fund:162210": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162210.html"
        },
        "fund:217008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217008.html"
        },
        "fund:110027": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110027.html"
        },
        "fund:206018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206018.html"
        },
        "fund:217024": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217024.html"
        },
        "fund:202105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202105.html"
        },
        "fund:110035": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110035.html"
        },
        "fund:000118": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000118.html"
        },
        "fund:519669": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519669.html"
        },
        "fund:000130": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000130.html"
        },
        "fund:000014": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
        },
        "fund:000406": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000406.html"
        },
        "fund:000122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
        },
        "fund:161010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161010.html"
        },
        "fund:128112": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_128112.html"
        },
        "fund:163005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163005.html"
        },
        "fund:217023": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217023.html"
        },
        "fund:000189": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000189.html"
        },
        "fund:164703": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
        },
        "fund:163819": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163819.html"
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
        "fund:160618": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160618.html"
        },
        "fund:164210": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164210.html"
        },
        "fund:180015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180015.html"
        },
        "fund:166010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166010.html"
        },
        "fund:163003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163003.html"
        },
        "fund:161505": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161505.html"
        },
        "fund:018993": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018993.html"
        },
        "fund:017102": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017102.html"
        },
        "fund:561980": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561980.html"
        },
        "fund:159516": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159516.html"
        },
        "fund:018504": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
        },
        "fund:159511": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159511.html"
        },
        "fund:016668": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016668.html"
        },
        "fund:017490": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
        },
        "fund:588200": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588200.html"
        },
        "fund:017746": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017746.html"
        },
        "fund:015368": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015368.html"
        },
        "fund:019071": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
        },
        "fund:019228": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019228.html"
        },
        "fund:009049": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
        },
        "fund:588110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588110.html"
        },
        "fund:016664": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016664.html"
        },
        "fund:017469": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017469.html"
        },
        "fund:018442": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
        },
        "fund:588020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588020.html"
        },
        "fund:017794": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017794.html"
        },
        "fund:014915": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014915.html"
        },
        "fund:013840": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013840.html"
        },
        "fund:018411": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018411.html"
        },
        "fund:562660": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562660.html"
        },
        "fund:008326": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008326.html"
        },
        "fund:016485": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016485.html"
        },
        "fund:159519": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159519.html"
        },
        "fund:017573": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
        },
        "fund:008988": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008988.html"
        },
        "fund:015967": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015967.html"
        },
        "fund:588460": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588460.html"
        },
        "fund:017075": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
        },
        "fund:016237": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016237.html"
        },
        "fund:159667": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159667.html"
        },
        "fund:588260": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
        },
        "fund:008657": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008657.html"
        },
        "fund:016370": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016370.html"
        },
        "fund:016372": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016372.html"
        },
        "fund:588030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588030.html"
        },
        "fund:159690": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159690.html"
        },
        "fund:159663": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159663.html"
        },
        "fund:016729": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016729.html"
        },
        "fund:017737": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017737.html"
        },
        "fund:009189": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009189.html"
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
        "fund:588120": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588120.html"
        },
        "fund:164212": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164212.html"
        },
        "fund:018167": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
        },
        "fund:007305": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
        },
        "fund:016157": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016157.html"
        },
        "fund:018124": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
        },
        "fund:159532": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159532.html"
        },
        "fund:008980": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
        },
        "fund:017723": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017723.html"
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
        "fund:014807": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014807.html"
        },
        "fund:008528": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008528.html"
        },
        "fund:506009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_506009.html"
        },
        "fund:159338": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159338.html"
        },
        "fund:159928": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159928.html"
        },
        "fund:159996": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159996.html"
        },
        "fund:159995": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159995.html"
        },
        "fund:159869": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159869.html"
        },
        "fund:516800": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516800.html"
        },
        "fund:515400": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515400.html"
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
        "fund:515220": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515220.html"
        },
        "fund:561360": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561360.html"
        },
        "fund:159666": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159666.html"
        },
        "fund:516970": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516970.html"
        },
        "fund:561170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561170.html"
        },
        "fund:159787": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159787.html"
        },
        "fund:515150": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
        },
        "fund:159937": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159937.html"
        },
        "fund:159985": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159985.html"
        },
        "fund:562360": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562360.html"
        },
        "fund:159593": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159593.html"
        },
        "fund:000071": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000071.html"
        },
        "fund:005675": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005675.html"
        },
        "fund:006327": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006327.html"
        },
        "fund:006328": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006328.html"
        },
        "fund:006479": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006479.html"
        },
        "fund:007844": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007844.html"
        },
        "fund:008401": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008401.html"
        },
        "fund:008971": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008971.html"
        },
        "fund:009975": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009975.html"
        },
        "fund:010789": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010789.html"
        },
        "fund:012348": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012348.html"
        },
        "fund:012349": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012349.html"
        },
        "fund:012570": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012570.html"
        },
        "fund:012571": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012571.html"
        },
        "fund:012752": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012752.html"
        },
        "fund:012805": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012805.html"
        },
        "fund:012864": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012864.html"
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
        "fund:013402": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013402.html"
        },
        "fund:014978": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014978.html"
        },
        "fund:015282": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015282.html"
        },
        "fund:015283": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015283.html"
        },
        "fund:015311": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
        },
        "fund:016280": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016280.html"
        },
        "fund:016453": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016453.html"
        },
        "fund:016971": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016971.html"
        },
        "fund:017028": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017028.html"
        },
        "fund:017030": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017030.html"
        },
        "fund:018044": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018044.html"
        },
        "fund:018065": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018065.html"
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
        "fund:018523": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018523.html"
        },
        "fund:018578": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
        },
        "fund:018738": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018738.html"
        },
        "fund:018853": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
        },
        "fund:019102": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019102.html"
        },
        "fund:019103": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019103.html"
        },
        "fund:019118": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019118.html"
        },
        "fund:019442": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
        },
        "fund:019495": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
        },
        "fund:019548": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019548.html"
        },
        "fund:019671": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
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
        "fund:019936": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019936.html"
        },
        "fund:020634": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
        },
        "fund:020712": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020712.html"
        },
        "fund:020743": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020743.html"
        },
        "fund:020744": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020744.html"
        },
        "fund:021000": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021000.html"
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
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
        },
        "fund:021189": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021189.html"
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
        "fund:021658": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021658.html"
        },
        "fund:021773": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021773.html"
        },
        "fund:021838": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021838.html"
        },
        "fund:022005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022005.html"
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
        "fund:022325": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022325.html"
        },
        "fund:110031": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110031.html"
        },
        "fund:118002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_118002.html"
        },
        "fund:158042": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_158042.html"
        },
        "fund:159518": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159518.html"
        },
        "fund:159529": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159529.html"
        },
        "fund:159605": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159605.html"
        },
        "fund:159687": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159687.html"
        },
        "fund:159699": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159699.html"
        },
        "fund:159740": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
        },
        "fund:159741": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159741.html"
        },
        "fund:159850": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159850.html"
        },
        "fund:160141": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160141.html"
        },
        "fund:160416": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160416.html"
        },
        "fund:160717": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160717.html"
        },
        "fund:160924": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160924.html"
        },
        "fund:161124": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161124.html"
        },
        "fund:161128": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161128.html"
        },
        "fund:161831": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161831.html"
        },
        "fund:162411": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162411.html"
        },
        "fund:513890": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513890.html"
        },
        "fund:513950": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513950.html"
        },
        "fund:520500": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520500.html"
        },
        "fund:520520": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
        },
        "fund:520590": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520590.html"
        },
        "fund:520870": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520870.html"
        },
        "fund:018064": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018064.html"
        },
        "fund:017641": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
        },
        "fund:007721": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
        },
        "fund:159655": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159655.html"
        },
        "fund:159612": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159612.html"
        },
        "fund:000834": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
        },
        "fund:015299": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
        },
        "fund:016055": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
        },
        "fund:016452": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
        },
        "fund:019547": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019547.html"
        },
        "fund:019524": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019524.html"
        },
        "fund:019441": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019441.html"
        },
        "fund:017894": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
        },
        "fund:017436": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
        },
        "fund:159941": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159941.html"
        },
        "fund:159660": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159660.html"
        },
        "fund:159632": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159632.html"
        },
        "fund:513870": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513870.html"
        },
        "fund:159509": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159509.html"
        },
        "fund:159577": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159577.html"
        },
        "fund:006611": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
        },
        "fund:162216": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162216.html"
        },
        "fund:000478": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
        },
        "fund:166802": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166802.html"
        },
        "fund:007044": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
        },
        "fund:162213": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162213.html"
        },
        "fund:000312": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000312.html"
        },
        "fund:007275": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
        },
        "fund:160807": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160807.html"
        },
        "fund:000311": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000311.html"
        },
        "fund:000512": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000512.html"
        },
        "fund:160706": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160706.html"
        },
        "fund:005788": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005788.html"
        },
        "fund:161039": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161039.html"
        },
        "fund:163808": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163808.html"
        },
        "fund:110026": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110026.html"
        },
        "fund:159977": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159977.html"
        },
        "fund:159957": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159957.html"
        },
        "fund:159961": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159961.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-12-23",
          "sourceUrl": null
        }
      },
      "navUpdated": 297,
      "navWarnings": {},
      "returnsUpdated": 637,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T00:24:32+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:519196": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519196.html"
          },
          "fund:001323": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001323.html"
          },
          "fund:000940": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
          },
          "fund:519195": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519195.html"
          },
          "fund:006533": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006533.html"
          },
          "fund:000390": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000390.html"
          },
          "fund:161912": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161912.html"
          },
          "fund:007346": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007346.html"
          },
          "fund:007343": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
          },
          "fund:006976": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006976.html"
          },
          "fund:163415": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
          },
          "fund:519702": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519702.html"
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
          "fund:000534": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
          },
          "fund:000242": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
          },
          "fund:630002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630002.html"
          },
          "fund:005914": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005914.html"
          },
          "fund:005819": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
          },
          "fund:007497": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007497.html"
          },
          "fund:000969": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000969.html"
          },
          "fund:006567": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006567.html"
          },
          "fund:001170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
          },
          "fund:000006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000006.html"
          },
          "fund:000598": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
          },
          "fund:000308": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000308.html"
          },
          "fund:519191": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519191.html"
          },
          "fund:160613": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160613.html"
          },
          "fund:519674": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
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
          "fund:000418": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
          },
          "fund:519644": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519644.html"
          },
          "fund:161132": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161132.html"
          },
          "fund:162201": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162201.html"
          },
          "fund:519185": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
          },
          "fund:000688": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000688.html"
          },
          "fund:020009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
          },
          "fund:001216": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001216.html"
          },
          "fund:519773": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519773.html"
          },
          "fund:006522": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006522.html"
          },
          "fund:519704": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519704.html"
          },
          "fund:006081": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006081.html"
          },
          "fund:166001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166001.html"
          },
          "fund:001117": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001117.html"
          },
          "fund:000165": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000165.html"
          },
          "fund:000663": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000663.html"
          },
          "fund:166020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166020.html"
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
          "fund:006281": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006281.html"
          },
          "fund:006887": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006887.html"
          },
          "fund:121006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121006.html"
          },
          "fund:000756": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
          },
          "fund:519712": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
          },
          "fund:673141": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
          },
          "fund:007146": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007146.html"
          },
          "fund:000717": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
          },
          "fund:001103": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
          },
          "fund:000652": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000652.html"
          },
          "fund:000739": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
          },
          "fund:005809": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005809.html"
          },
          "fund:001198": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001198.html"
          },
          "fund:007777": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007777.html"
          },
          "fund:202027": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202027.html"
          },
          "fund:210002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210002.html"
          },
          "fund:005821": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005821.html"
          },
          "fund:163804": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
          },
          "fund:000805": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
          },
          "fund:000462": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000462.html"
          },
          "fund:000586": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000586.html"
          },
          "fund:110015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110015.html"
          },
          "fund:000011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000011.html"
          },
          "fund:160603": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160603.html"
          },
          "fund:519089": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519089.html"
          },
          "fund:519766": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519766.html"
          },
          "fund:007353": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007353.html"
          },
          "fund:001302": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001302.html"
          },
          "fund:001008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
          },
          "fund:166005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166005.html"
          },
          "fund:005875": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005875.html"
          },
          "fund:000263": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000263.html"
          },
          "fund:519909": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
          },
          "fund:200015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200015.html"
          },
          "fund:001244": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
          },
          "fund:163406": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163406.html"
          },
          "fund:580009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
          },
          "fund:160324": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160324.html"
          },
          "fund:000039": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000039.html"
          },
          "fund:001036": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001036.html"
          },
          "fund:673060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673060.html"
          },
          "fund:005760": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005760.html"
          },
          "fund:005876": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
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
          "fund:550009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_550009.html"
          },
          "fund:005668": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
          },
          "fund:000823": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000823.html"
          },
          "fund:001186": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
          },
          "fund:001188": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
          },
          "fund:160133": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160133.html"
          },
          "fund:000601": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
          },
          "fund:000082": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000082.html"
          },
          "fund:000991": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000991.html"
          },
          "fund:000436": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000436.html"
          },
          "fund:169104": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
          },
          "fund:162102": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162102.html"
          },
          "fund:000609": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000609.html"
          },
          "fund:163807": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163807.html"
          },
          "fund:006580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-21",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006580.html"
          },
          "fund:001105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
          },
          "fund:000573": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000573.html"
          },
          "fund:000603": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000603.html"
          },
          "fund:519005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519005.html"
          },
          "fund:000970": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000970.html"
          },
          "fund:000408": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
          },
          "fund:200012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
          },
          "fund:590003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590003.html"
          },
          "fund:007349": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007349.html"
          },
          "fund:202002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
          },
          "fund:206009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206009.html"
          },
          "fund:673110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673110.html"
          },
          "fund:006430": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006430.html"
          },
          "fund:006921": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006921.html"
          },
          "fund:006122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006122.html"
          },
          "fund:000925": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000925.html"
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
          "fund:005682": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005682.html"
          },
          "fund:000939": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000939.html"
          },
          "fund:163411": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163411.html"
          },
          "fund:519029": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519029.html"
          },
          "fund:160106": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160106.html"
          },
          "fund:006013": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
          },
          "fund:750001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750001.html"
          },
          "fund:000219": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000219.html"
          },
          "fund:005777": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005777.html"
          },
          "fund:000778": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000778.html"
          },
          "fund:020023": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020023.html"
          },
          "fund:160605": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160605.html"
          },
          "fund:001272": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001272.html"
          },
          "fund:000173": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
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
          "fund:005840": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
          },
          "fund:110025": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110025.html"
          },
          "fund:001279": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
          },
          "fund:001053": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001053.html"
          },
          "fund:163402": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163402.html"
          },
          "fund:163412": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163412.html"
          },
          "fund:005730": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005730.html"
          },
          "fund:000967": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000967.html"
          },
          "fund:160607": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160607.html"
          },
          "fund:540007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
          },
          "fund:160518": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160518.html"
          },
          "fund:000751": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000751.html"
          },
          "fund:007271": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007271.html"
          },
          "fund:202212": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202212.html"
          },
          "fund:160105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160105.html"
          },
          "fund:001158": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001158.html"
          },
          "fund:000928": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000928.html"
          },
          "fund:000877": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000877.html"
          },
          "fund:006132": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006132.html"
          },
          "fund:210004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210004.html"
          },
          "fund:519979": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519979.html"
          },
          "fund:540006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540006.html"
          },
          "fund:166009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166009.html"
          },
          "fund:005732": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005732.html"
          },
          "fund:005939": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005939.html"
          },
          "fund:001224": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001224.html"
          },
          "fund:000714": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000714.html"
          },
          "fund:217020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217020.html"
          },
          "fund:530006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530006.html"
          },
          "fund:000689": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000689.html"
          },
          "fund:180012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
          },
          "fund:519120": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519120.html"
          },
          "fund:000021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
          },
          "fund:180001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180001.html"
          },
          "fund:519069": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519069.html"
          },
          "fund:001028": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001028.html"
          },
          "fund:001156": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
          },
          "fund:121002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121002.html"
          },
          "fund:202011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
          },
          "fund:000270": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000270.html"
          },
          "fund:166019": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166019.html"
          },
          "fund:007470": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007470.html"
          },
          "fund:000061": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
          },
          "fund:160127": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160127.html"
          },
          "fund:121003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121003.html"
          },
          "fund:206001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206001.html"
          },
          "fund:630011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630011.html"
          },
          "fund:206002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206002.html"
          },
          "fund:000199": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000199.html"
          },
          "fund:690001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
          },
          "fund:005742": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005742.html"
          },
          "fund:530003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
          },
          "fund:004848": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
          },
          "fund:000824": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
          },
          "fund:530012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530012.html"
          },
          "fund:000727": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
          },
          "fund:005805": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005805.html"
          },
          "fund:000584": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000584.html"
          },
          "fund:169101": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
          },
          "fund:000960": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000960.html"
          },
          "fund:519015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519015.html"
          },
          "fund:660004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660004.html"
          },
          "fund:006299": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006299.html"
          },
          "fund:000029": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000029.html"
          },
          "fund:519975": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
          },
          "fund:005738": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005738.html"
          },
          "fund:217010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217010.html"
          },
          "fund:000612": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
          },
          "fund:690007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690007.html"
          },
          "fund:519772": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519772.html"
          },
          "fund:005739": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005739.html"
          },
          "fund:217001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217001.html"
          },
          "fund:213008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213008.html"
          },
          "fund:163417": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163417.html"
          },
          "fund:000729": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000729.html"
          },
          "fund:000831": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000831.html"
          },
          "fund:169102": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169102.html"
          },
          "fund:006243": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006243.html"
          },
          "fund:001222": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001222.html"
          },
          "fund:630016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
          },
          "fund:000001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000001.html"
          },
          "fund:163810": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163810.html"
          },
          "fund:007137": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007137.html"
          },
          "fund:001126": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001126.html"
          },
          "fund:690011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690011.html"
          },
          "fund:660005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
          },
          "fund:007345": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007345.html"
          },
          "fund:005711": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005711.html"
          },
          "fund:000535": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000535.html"
          },
          "fund:000963": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000963.html"
          },
          "fund:160505": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160505.html"
          },
          "fund:006336": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006336.html"
          },
          "fund:006371": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006371.html"
          },
          "fund:163803": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163803.html"
          },
          "fund:121005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121005.html"
          },
          "fund:519670": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519670.html"
          },
          "fund:150103": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_150103.html"
          },
          "fund:180018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180018.html"
          },
          "fund:519150": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519150.html"
          },
          "fund:519018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
          },
          "fund:020010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020010.html"
          },
          "fund:001171": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001171.html"
          },
          "fund:160624": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160624.html"
          },
          "fund:005680": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
          },
          "fund:110022": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110022.html"
          },
          "fund:200001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
          },
          "fund:163302": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163302.html"
          },
          "fund:163110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163110.html"
          },
          "fund:229002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_229002.html"
          },
          "fund:000566": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000566.html"
          },
          "fund:005968": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005968.html"
          },
          "fund:519655": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519655.html"
          },
          "fund:000711": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
          },
          "fund:630015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630015.html"
          },
          "fund:519068": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519068.html"
          },
          "fund:000924": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
          },
          "fund:000452": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000452.html"
          },
          "fund:001298": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001298.html"
          },
          "fund:530011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530011.html"
          },
          "fund:530001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530001.html"
          },
          "fund:007484": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007484.html"
          },
          "fund:006769": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006769.html"
          },
          "fund:213001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
          },
          "fund:006373": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006373.html"
          },
          "fund:007280": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007280.html"
          },
          "fund:160723": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160723.html"
          },
          "fund:539002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539002.html"
          },
          "fund:006282": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006282.html"
          },
          "fund:161129": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161129.html"
          },
          "fund:009108": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009108.html"
          },
          "fund:540012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540012.html"
          },
          "fund:160221": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160221.html"
          },
          "fund:008253": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008253.html"
          },
          "fund:007817": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007817.html"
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
          "fund:519677": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
          },
          "fund:006034": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006034.html"
          },
          "fund:165312": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165312.html"
          },
          "fund:006809": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006809.html"
          },
          "fund:007593": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007593.html"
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
          "fund:000835": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000835.html"
          },
          "fund:217019": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217019.html"
          },
          "fund:006909": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006909.html"
          },
          "fund:007664": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007664.html"
          },
          "fund:000172": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000172.html"
          },
          "fund:160222": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160222.html"
          },
          "fund:161725": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161725.html"
          },
          "fund:161604": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161604.html"
          },
          "fund:515880": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515880.html"
          },
          "fund:515050": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515050.html"
          },
          "fund:513880": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513880.html"
          },
          "fund:159968": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159968.html"
          },
          "fund:159915": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159915.html"
          },
          "fund:000047": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
          },
          "fund:110017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110017.html"
          },
          "fund:002924": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002924.html"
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
          "fund:162210": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162210.html"
          },
          "fund:217008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217008.html"
          },
          "fund:110027": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110027.html"
          },
          "fund:206018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206018.html"
          },
          "fund:217024": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217024.html"
          },
          "fund:202105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202105.html"
          },
          "fund:110035": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110035.html"
          },
          "fund:000118": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000118.html"
          },
          "fund:519669": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519669.html"
          },
          "fund:000130": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000130.html"
          },
          "fund:000014": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
          },
          "fund:000406": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000406.html"
          },
          "fund:000122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
          },
          "fund:161010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161010.html"
          },
          "fund:128112": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_128112.html"
          },
          "fund:163005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163005.html"
          },
          "fund:217023": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217023.html"
          },
          "fund:000189": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000189.html"
          },
          "fund:164703": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
          },
          "fund:163819": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163819.html"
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
          "fund:160618": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160618.html"
          },
          "fund:164210": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164210.html"
          },
          "fund:180015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180015.html"
          },
          "fund:166010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166010.html"
          },
          "fund:163003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163003.html"
          },
          "fund:161505": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161505.html"
          },
          "fund:018993": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018993.html"
          },
          "fund:017102": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017102.html"
          },
          "fund:561980": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561980.html"
          },
          "fund:159516": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159516.html"
          },
          "fund:018504": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
          },
          "fund:159511": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159511.html"
          },
          "fund:016668": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016668.html"
          },
          "fund:017490": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
          },
          "fund:588200": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588200.html"
          },
          "fund:017746": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017746.html"
          },
          "fund:015368": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015368.html"
          },
          "fund:019071": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
          },
          "fund:019228": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019228.html"
          },
          "fund:009049": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
          },
          "fund:588110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588110.html"
          },
          "fund:016664": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016664.html"
          },
          "fund:017469": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017469.html"
          },
          "fund:018442": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
          },
          "fund:588020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588020.html"
          },
          "fund:017794": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017794.html"
          },
          "fund:014915": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014915.html"
          },
          "fund:013840": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013840.html"
          },
          "fund:018411": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018411.html"
          },
          "fund:562660": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562660.html"
          },
          "fund:008326": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008326.html"
          },
          "fund:016485": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016485.html"
          },
          "fund:159519": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159519.html"
          },
          "fund:017573": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
          },
          "fund:008988": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008988.html"
          },
          "fund:015967": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015967.html"
          },
          "fund:588460": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588460.html"
          },
          "fund:017075": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
          },
          "fund:016237": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016237.html"
          },
          "fund:159667": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159667.html"
          },
          "fund:588260": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
          },
          "fund:008657": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008657.html"
          },
          "fund:016370": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016370.html"
          },
          "fund:016372": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016372.html"
          },
          "fund:588030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588030.html"
          },
          "fund:159690": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159690.html"
          },
          "fund:159663": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159663.html"
          },
          "fund:016729": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016729.html"
          },
          "fund:017737": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017737.html"
          },
          "fund:009189": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009189.html"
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
          "fund:588120": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588120.html"
          },
          "fund:164212": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164212.html"
          },
          "fund:018167": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
          },
          "fund:007305": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
          },
          "fund:016157": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016157.html"
          },
          "fund:018124": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
          },
          "fund:159532": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159532.html"
          },
          "fund:008980": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
          },
          "fund:017723": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017723.html"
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
          "fund:014807": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014807.html"
          },
          "fund:008528": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008528.html"
          },
          "fund:506009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_506009.html"
          },
          "fund:159338": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159338.html"
          },
          "fund:159928": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159928.html"
          },
          "fund:159996": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159996.html"
          },
          "fund:159995": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159995.html"
          },
          "fund:159869": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159869.html"
          },
          "fund:516800": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516800.html"
          },
          "fund:515400": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515400.html"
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
          "fund:515220": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515220.html"
          },
          "fund:561360": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561360.html"
          },
          "fund:159666": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159666.html"
          },
          "fund:516970": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516970.html"
          },
          "fund:561170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_561170.html"
          },
          "fund:159787": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159787.html"
          },
          "fund:515150": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
          },
          "fund:159937": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159937.html"
          },
          "fund:159985": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159985.html"
          },
          "fund:562360": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_562360.html"
          },
          "fund:159593": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159593.html"
          },
          "fund:000071": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000071.html"
          },
          "fund:005675": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005675.html"
          },
          "fund:006327": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006327.html"
          },
          "fund:006328": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006328.html"
          },
          "fund:006479": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006479.html"
          },
          "fund:007844": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007844.html"
          },
          "fund:008401": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008401.html"
          },
          "fund:008971": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008971.html"
          },
          "fund:009975": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009975.html"
          },
          "fund:010789": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010789.html"
          },
          "fund:012348": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012348.html"
          },
          "fund:012349": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012349.html"
          },
          "fund:012570": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012570.html"
          },
          "fund:012571": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012571.html"
          },
          "fund:012752": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012752.html"
          },
          "fund:012805": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012805.html"
          },
          "fund:012864": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012864.html"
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
          "fund:013402": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013402.html"
          },
          "fund:014978": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014978.html"
          },
          "fund:015282": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015282.html"
          },
          "fund:015283": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015283.html"
          },
          "fund:015311": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
          },
          "fund:016280": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016280.html"
          },
          "fund:016453": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016453.html"
          },
          "fund:016971": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016971.html"
          },
          "fund:017028": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017028.html"
          },
          "fund:017030": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017030.html"
          },
          "fund:018044": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018044.html"
          },
          "fund:018065": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018065.html"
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
          "fund:018523": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018523.html"
          },
          "fund:018578": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
          },
          "fund:018738": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018738.html"
          },
          "fund:018853": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
          },
          "fund:019102": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019102.html"
          },
          "fund:019103": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019103.html"
          },
          "fund:019118": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019118.html"
          },
          "fund:019442": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
          },
          "fund:019495": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
          },
          "fund:019548": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019548.html"
          },
          "fund:019671": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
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
          "fund:019936": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019936.html"
          },
          "fund:020634": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
          },
          "fund:020712": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020712.html"
          },
          "fund:020743": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020743.html"
          },
          "fund:020744": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020744.html"
          },
          "fund:021000": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021000.html"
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
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
          },
          "fund:021189": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021189.html"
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
          "fund:021658": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021658.html"
          },
          "fund:021773": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021773.html"
          },
          "fund:021838": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021838.html"
          },
          "fund:022005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022005.html"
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
          "fund:022325": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022325.html"
          },
          "fund:110031": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110031.html"
          },
          "fund:118002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_118002.html"
          },
          "fund:158042": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_158042.html"
          },
          "fund:159518": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159518.html"
          },
          "fund:159529": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159529.html"
          },
          "fund:159605": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159605.html"
          },
          "fund:159687": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159687.html"
          },
          "fund:159699": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159699.html"
          },
          "fund:159740": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
          },
          "fund:159741": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159741.html"
          },
          "fund:159850": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159850.html"
          },
          "fund:160141": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160141.html"
          },
          "fund:160416": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160416.html"
          },
          "fund:160717": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160717.html"
          },
          "fund:160924": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160924.html"
          },
          "fund:161124": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161124.html"
          },
          "fund:161128": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161128.html"
          },
          "fund:161831": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161831.html"
          },
          "fund:162411": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162411.html"
          },
          "fund:513890": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513890.html"
          },
          "fund:513950": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513950.html"
          },
          "fund:520500": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520500.html"
          },
          "fund:520520": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
          },
          "fund:520590": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520590.html"
          },
          "fund:520870": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520870.html"
          },
          "fund:018064": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018064.html"
          },
          "fund:017641": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
          },
          "fund:007721": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
          },
          "fund:159655": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159655.html"
          },
          "fund:159612": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159612.html"
          },
          "fund:000834": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
          },
          "fund:015299": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
          },
          "fund:016055": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
          },
          "fund:016452": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
          },
          "fund:019547": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019547.html"
          },
          "fund:019524": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019524.html"
          },
          "fund:019441": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019441.html"
          },
          "fund:017894": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
          },
          "fund:017436": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
          },
          "fund:159941": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159941.html"
          },
          "fund:159660": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159660.html"
          },
          "fund:159632": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159632.html"
          },
          "fund:513870": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513870.html"
          },
          "fund:159509": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159509.html"
          },
          "fund:159577": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159577.html"
          },
          "fund:006611": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
          },
          "fund:162216": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162216.html"
          },
          "fund:000478": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
          },
          "fund:166802": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166802.html"
          },
          "fund:007044": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
          },
          "fund:162213": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162213.html"
          },
          "fund:000312": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000312.html"
          },
          "fund:007275": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
          },
          "fund:160807": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160807.html"
          },
          "fund:000311": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000311.html"
          },
          "fund:000512": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000512.html"
          },
          "fund:160706": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160706.html"
          },
          "fund:005788": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005788.html"
          },
          "fund:161039": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161039.html"
          },
          "fund:163808": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163808.html"
          },
          "fund:110026": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110026.html"
          },
          "fund:159977": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159977.html"
          },
          "fund:159957": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159957.html"
          },
          "fund:159961": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159961.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-12-23",
            "sourceUrl": null
          }
        },
        "navUpdated": 297,
        "navWarnings": {},
        "returnsUpdated": 637,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:21:18+00:00",
      "asOf": "2026-12-24",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 23.1
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:21:18+00:00",
        "asOf": "2026-12-24",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 23.1
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:35+00:00",
      "exitCode": 0,
      "seconds": 0.1,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:35+00:00",
        "exitCode": 0,
        "seconds": 0.1,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:37+00:00",
      "exitCode": 0,
      "seconds": 1.53,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:37+00:00",
        "exitCode": 0,
        "seconds": 1.53,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:36+00:00",
      "exitCode": 0,
      "seconds": 0.98,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:36+00:00",
        "exitCode": 0,
        "seconds": 0.98,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:46+00:00",
      "exitCode": 0,
      "seconds": 1.76,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:46+00:00",
        "exitCode": 0,
        "seconds": 1.76,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:45+00:00",
      "exitCode": 0,
      "seconds": 9.18,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:45+00:00",
        "exitCode": 0,
        "seconds": 9.18,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-25T00:24:39+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-22"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 4.11
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T00:24:39+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-22"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 4.11
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-25T00:20:55+00:00",
      "mode": "online",
      "records": 596,
      "requested": 1690,
      "failures": {
        "000001": "HTTP Error 403: Forbidden",
        "000006": "HTTP Error 403: Forbidden",
        "000011": "HTTP Error 403: Forbidden",
        "000014": "HTTP Error 403: Forbidden",
        "000020": "HTTP Error 403: Forbidden",
        "000021": "HTTP Error 403: Forbidden",
        "000029": "HTTP Error 403: Forbidden",
        "000039": "HTTP Error 403: Forbidden",
        "000047": "HTTP Error 403: Forbidden",
        "000061": "HTTP Error 403: Forbidden",
        "000071": "HTTP Error 403: Forbidden",
        "000082": "HTTP Error 403: Forbidden",
        "000083": "HTTP Error 403: Forbidden",
        "000107": "HTTP Error 403: Forbidden",
        "000118": "HTTP Error 403: Forbidden",
        "000122": "HTTP Error 403: Forbidden",
        "000124": "HTTP Error 403: Forbidden",
        "000127": "HTTP Error 403: Forbidden",
        "000130": "HTTP Error 403: Forbidden",
        "000136": "HTTP Error 403: Forbidden",
        "000143": "HTTP Error 403: Forbidden",
        "000165": "HTTP Error 403: Forbidden",
        "000171": "HTTP Error 403: Forbidden",
        "000172": "HTTP Error 403: Forbidden",
        "000173": "HTTP Error 403: Forbidden",
        "000179": "HTTP Error 403: Forbidden",
        "000184": "HTTP Error 403: Forbidden",
        "000189": "HTTP Error 403: Forbidden",
        "000199": "HTTP Error 403: Forbidden",
        "000219": "HTTP Error 403: Forbidden",
        "000220": "HTTP Error 403: Forbidden",
        "000242": "HTTP Error 403: Forbidden",
        "000254": "HTTP Error 403: Forbidden",
        "000259": "HTTP Error 403: Forbidden",
        "000263": "HTTP Error 403: Forbidden",
        "000270": "HTTP Error 403: Forbidden",
        "000279": "HTTP Error 403: Forbidden",
        "000294": "HTTP Error 403: Forbidden",
        "000308": "HTTP Error 403: Forbidden",
        "000311": "HTTP Error 403: Forbidden",
        "000312": "HTTP Error 403: Forbidden",
        "000327": "HTTP Error 403: Forbidden",
        "000336": "HTTP Error 403: Forbidden",
        "000339": "HTTP Error 403: Forbidden",
        "000354": "HTTP Error 403: Forbidden",
        "000362": "HTTP Error 403: Forbidden",
        "000368": "HTTP Error 403: Forbidden",
        "000369": "HTTP Error 403: Forbidden",
        "000385": "HTTP Error 403: Forbidden",
        "000390": "HTTP Error 403: Forbidden",
        "000404": "HTTP Error 403: Forbidden",
        "000406": "HTTP Error 403: Forbidden",
        "000408": "HTTP Error 403: Forbidden",
        "000409": "HTTP Error 403: Forbidden",
        "000411": "HTTP Error 403: Forbidden",
        "000418": "HTTP Error 403: Forbidden",
        "000431": "HTTP Error 403: Forbidden",
        "000436": "HTTP Error 403: Forbidden",
        "000452": "HTTP Error 403: Forbidden",
        "000457": "HTTP Error 403: Forbidden",
        "000462": "HTTP Error 403: Forbidden",
        "000471": "HTTP Error 403: Forbidden",
        "000478": "HTTP Error 403: Forbidden",
        "000480": "HTTP Error 403: Forbidden",
        "000512": "HTTP Error 403: Forbidden",
        "000513": "HTTP Error 403: Forbidden",
        "000520": "HTTP Error 403: Forbidden",
        "000523": "HTTP Error 403: Forbidden",
        "000524": "HTTP Error 403: Forbidden",
        "000527": "HTTP Error 403: Forbidden",
        "000531": "HTTP Error 403: Forbidden",
        "000532": "HTTP Error 403: Forbidden",
        "000534": "HTTP Error 403: Forbidden",
        "000535": "HTTP Error 403: Forbidden",
        "000541": "HTTP Error 403: Forbidden",
        "000547": "HTTP Error 403: Forbidden",
        "000566": "HTTP Error 403: Forbidden",
        "000573": "HTTP Error 403: Forbidden",
        "000574": "HTTP Error 403: Forbidden",
        "000577": "HTTP Error 403: Forbidden",
        "000584": "HTTP Error 403: Forbidden",
        "000586": "HTTP Error 403: Forbidden",
        "000592": "HTTP Error 403: Forbidden",
        "000594": "HTTP Error 403: Forbidden",
        "000595": "HTTP Error 403: Forbidden",
        "000598": "HTTP Error 403: Forbidden",
        "000601": "HTTP Error 403: Forbidden",
        "000603": "HTTP Error 403: Forbidden",
        "000609": "HTTP Error 403: Forbidden",
        "000612": "HTTP Error 403: Forbidden",
        "000614": "HTTP Error 403: Forbidden",
        "000628": "HTTP Error 403: Forbidden",
        "000634": "HTTP Error 403: Forbidden",
        "000652": "HTTP Error 403: Forbidden",
        "000656": "HTTP Error 403: Forbidden",
        "000663": "HTTP Error 403: Forbidden",
        "000668": "HTTP Error 403: Forbidden",
        "000688": "HTTP Error 403: Forbidden",
        "000689": "HTTP Error 403: Forbidden",
        "000697": "HTTP Error 403: Forbidden",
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
        "004848": "could not convert string to float: '--'",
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
        "110005": "HTTP Error 403: Forbidden",
        "110008": "HTTP Error 403: Forbidden",
        "110009": "HTTP Error 403: Forbidden",
        "110012": "HTTP Error 403: Forbidden",
        "110013": "HTTP Error 403: Forbidden",
        "110015": "HTTP Error 403: Forbidden",
        "110017": "HTTP Error 403: Forbidden",
        "110021": "HTTP Error 403: Forbidden",
        "110022": "HTTP Error 403: Forbidden",
        "110023": "HTTP Error 403: Forbidden",
        "110025": "HTTP Error 403: Forbidden",
        "110026": "HTTP Error 403: Forbidden",
        "110027": "HTTP Error 403: Forbidden",
        "110029": "HTTP Error 403: Forbidden",
        "110030": "HTTP Error 403: Forbidden",
        "110031": "HTTP Error 403: Forbidden",
        "110035": "HTTP Error 403: Forbidden",
        "112002": "HTTP Error 403: Forbidden",
        "118002": "HTTP Error 403: Forbidden",
        "121002": "HTTP Error 403: Forbidden",
        "121003": "HTTP Error 403: Forbidden",
        "121005": "HTTP Error 403: Forbidden",
        "121006": "HTTP Error 403: Forbidden",
        "121008": "HTTP Error 403: Forbidden",
        "121009": "HTTP Error 403: Forbidden",
        "121010": "HTTP Error 403: Forbidden",
        "121012": "HTTP Error 403: Forbidden",
        "128112": "HTTP Error 403: Forbidden",
        "150103": "HTTP Error 403: Forbidden",
        "150968": "HTTP Error 403: Forbidden",
        "151001": "HTTP Error 403: Forbidden",
        "158042": "HTTP Error 403: Forbidden",
        "159100": "HTTP Error 403: Forbidden",
        "159202": "HTTP Error 403: Forbidden",
        "159303": "HTTP Error 403: Forbidden",
        "159329": "HTTP Error 403: Forbidden",
        "159338": "HTTP Error 403: Forbidden",
        "159501": "HTTP Error 403: Forbidden",
        "159502": "HTTP Error 403: Forbidden",
        "159509": "HTTP Error 403: Forbidden",
        "159511": "HTTP Error 403: Forbidden",
        "159513": "HTTP Error 403: Forbidden",
        "159516": "HTTP Error 403: Forbidden",
        "159518": "HTTP Error 403: Forbidden",
        "159519": "HTTP Error 403: Forbidden",
        "159529": "HTTP Error 403: Forbidden",
        "159532": "HTTP Error 403: Forbidden",
        "159557": "HTTP Error 403: Forbidden",
        "159561": "HTTP Error 403: Forbidden",
        "159577": "HTTP Error 403: Forbidden",
        "159593": "HTTP Error 403: Forbidden",
        "159605": "HTTP Error 403: Forbidden",
        "159607": "HTTP Error 403: Forbidden",
        "159611": "HTTP Error 403: Forbidden",
        "159612": "HTTP Error 403: Forbidden",
        "159615": "HTTP Error 403: Forbidden",
        "159632": "HTTP Error 403: Forbidden",
        "159655": "HTTP Error 403: Forbidden",
        "159659": "HTTP Error 403: Forbidden",
        "159660": "HTTP Error 403: Forbidden",
        "159663": "HTTP Error 403: Forbidden",
        "159665": "HTTP Error 403: Forbidden",
        "159666": "HTTP Error 403: Forbidden",
        "159667": "HTTP Error 403: Forbidden",
        "159687": "HTTP Error 403: Forbidden",
        "159688": "HTTP Error 403: Forbidden",
        "159690": "HTTP Error 403: Forbidden",
        "159695": "HTTP Error 403: Forbidden",
        "159696": "HTTP Error 403: Forbidden",
        "159699": "HTTP Error 403: Forbidden",
        "159740": "HTTP Error 403: Forbidden",
        "159741": "HTTP Error 403: Forbidden",
        "159742": "HTTP Error 403: Forbidden",
        "159747": "HTTP Error 403: Forbidden",
        "159750": "HTTP Error 403: Forbidden",
        "159755": "HTTP Error 403: Forbidden",
        "159787": "HTTP Error 403: Forbidden",
        "159811": "HTTP Error 403: Forbidden",
        "159822": "HTTP Error 403: Forbidden",
        "159850": "HTTP Error 403: Forbidden",
        "159866": "HTTP Error 403: Forbidden",
        "159869": "HTTP Error 403: Forbidden",
        "159892": "HTTP Error 403: Forbidden",
        "159901": "HTTP Error 403: Forbidden",
        "159909": "HTTP Error 403: Forbidden",
        "159915": "HTTP Error 403: Forbidden",
        "159920": "HTTP Error 403: Forbidden",
        "159928": "HTTP Error 403: Forbidden",
        "159937": "HTTP Error 403: Forbidden",
        "159941": "HTTP Error 403: Forbidden",
        "159957": "HTTP Error 403: Forbidden",
        "159958": "HTTP Error 403: Forbidden",
        "159961": "HTTP Error 403: Forbidden",
        "159964": "HTTP Error 403: Forbidden",
        "159967": "HTTP Error 403: Forbidden",
        "159968": "HTTP Error 403: Forbidden",
        "159971": "HTTP Error 403: Forbidden",
        "159973": "HTTP Error 403: Forbidden",
        "159977": "HTTP Error 403: Forbidden",
        "159985": "HTTP Error 403: Forbidden",
        "159992": "HTTP Error 403: Forbidden",
        "159995": "HTTP Error 403: Forbidden",
        "159996": "HTTP Error 403: Forbidden",
        "159998": "HTTP Error 403: Forbidden",
        "160105": "HTTP Error 403: Forbidden",
        "160106": "HTTP Error 403: Forbidden",
        "160127": "HTTP Error 403: Forbidden",
        "160133": "HTTP Error 403: Forbidden",
        "160137": "HTTP Error 403: Forbidden",
        "160140": "HTTP Error 403: Forbidden",
        "160141": "HTTP Error 403: Forbidden",
        "160213": "HTTP Error 403: Forbidden",
        "160221": "HTTP Error 403: Forbidden",
        "160222": "HTTP Error 403: Forbidden",
        "160324": "HTTP Error 403: Forbidden",
        "160416": "HTTP Error 403: Forbidden",
        "160505": "HTTP Error 403: Forbidden",
        "160512": "HTTP Error 403: Forbidden",
        "160513": "HTTP Error 403: Forbidden",
        "160517": "HTTP Error 403: Forbidden",
        "160518": "HTTP Error 403: Forbidden",
        "160603": "HTTP Error 403: Forbidden",
        "160605": "HTTP Error 403: Forbidden",
        "160607": "HTTP Error 403: Forbidden",
        "160610": "HTTP Error 403: Forbidden",
        "160613": "HTTP Error 403: Forbidden",
        "160618": "HTTP Error 403: Forbidden",
        "160620": "HTTP Error 403: Forbidden",
        "160624": "HTTP Error 403: Forbidden",
        "160626": "HTTP Error 403: Forbidden",
        "160627": "HTTP Error 403: Forbidden",
        "160706": "HTTP Error 403: Forbidden",
        "160717": "HTTP Error 403: Forbidden",
        "160723": "HTTP Error 403: Forbidden",
        "160806": "HTTP Error 403: Forbidden",
        "160807": "HTTP Error 403: Forbidden",
        "160813": "HTTP Error 403: Forbidden",
        "160916": "HTTP Error 403: Forbidden",
        "160918": "HTTP Error 403: Forbidden",
        "160919": "HTTP Error 403: Forbidden",
        "160924": "HTTP Error 403: Forbidden",
        "161005": "HTTP Error 403: Forbidden",
        "161010": "HTTP Error 403: Forbidden",
        "161015": "HTTP Error 403: Forbidden",
        "161017": "HTTP Error 403: Forbidden",
        "161019": "HTTP Error 403: Forbidden",
        "161029": "HTTP Error 403: Forbidden",
        "161037": "HTTP Error 403: Forbidden",
        "161039": "HTTP Error 403: Forbidden",
        "161115": "HTTP Error 403: Forbidden",
        "161121": "HTTP Error 403: Forbidden",
        "161124": "HTTP Error 403: Forbidden",
        "161125": "HTTP Error 403: Forbidden",
        "161126": "HTTP Error 403: Forbidden",
        "161127": "HTTP Error 403: Forbidden",
        "161128": "HTTP Error 403: Forbidden",
        "161129": "HTTP Error 403: Forbidden",
        "161130": "HTTP Error 403: Forbidden",
        "161132": "HTTP Error 403: Forbidden",
        "161217": "HTTP Error 403: Forbidden",
        "161219": "HTTP Error 403: Forbidden",
        "161222": "HTTP Error 403: Forbidden",
        "161225": "HTTP Error 403: Forbidden",
        "161505": "HTTP Error 403: Forbidden",
        "161604": "HTTP Error 403: Forbidden",
        "161606": "HTTP Error 403: Forbidden",
        "161607": "HTTP Error 403: Forbidden",
        "161611": "HTTP Error 403: Forbidden",
        "161613": "HTTP Error 403: Forbidden",
        "161626": "HTTP Error 403: Forbidden",
        "161631": "HTTP Error 403: Forbidden",
        "161706": "HTTP Error 403: Forbidden",
        "161715": "HTTP Error 403: Forbidden",
        "161723": "HTTP Error 403: Forbidden",
        "161724": "HTTP Error 403: Forbidden",
        "161725": "HTTP Error 403: Forbidden",
        "161729": "HTTP Error 403: Forbidden",
        "161810": "HTTP Error 403: Forbidden",
        "161831": "HTTP Error 403: Forbidden",
        "161903": "HTTP Error 403: Forbidden",
        "161907": "HTTP Error 403: Forbidden",
        "161908": "HTTP Error 403: Forbidden",
        "161912": "HTTP Error 403: Forbidden",
        "162006": "HTTP Error 403: Forbidden",
        "162102": "HTTP Error 403: Forbidden",
        "162105": "HTTP Error 403: Forbidden",
        "162201": "HTTP Error 403: Forbidden",
        "162204": "HTTP Error 403: Forbidden",
        "162208": "HTTP Error 403: Forbidden",
        "162210": "HTTP Error 403: Forbidden",
        "162213": "HTTP Error 403: Forbidden",
        "162214": "HTTP Error 403: Forbidden",
        "162216": "HTTP Error 403: Forbidden",
        "162411": "HTTP Error 403: Forbidden",
        "162415": "HTTP Error 403: Forbidden",
        "162607": "HTTP Error 403: Forbidden",
        "162719": "HTTP Error 403: Forbidden",
        "163003": "HTTP Error 403: Forbidden",
        "163005": "HTTP Error 403: Forbidden",
        "163110": "HTTP Error 403: Forbidden",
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
        "506009": "could not convert string to float: '--'",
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
        "519979": "HTTP Error 403: Forbidden",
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
        "attemptedAt": "2026-12-25T00:20:55+00:00",
        "mode": "online",
        "records": 596,
        "requested": 1690,
        "failures": {
          "000001": "HTTP Error 403: Forbidden",
          "000006": "HTTP Error 403: Forbidden",
          "000011": "HTTP Error 403: Forbidden",
          "000014": "HTTP Error 403: Forbidden",
          "000020": "HTTP Error 403: Forbidden",
          "000021": "HTTP Error 403: Forbidden",
          "000029": "HTTP Error 403: Forbidden",
          "000039": "HTTP Error 403: Forbidden",
          "000047": "HTTP Error 403: Forbidden",
          "000061": "HTTP Error 403: Forbidden",
          "000071": "HTTP Error 403: Forbidden",
          "000082": "HTTP Error 403: Forbidden",
          "000083": "HTTP Error 403: Forbidden",
          "000107": "HTTP Error 403: Forbidden",
          "000118": "HTTP Error 403: Forbidden",
          "000122": "HTTP Error 403: Forbidden",
          "000124": "HTTP Error 403: Forbidden",
          "000127": "HTTP Error 403: Forbidden",
          "000130": "HTTP Error 403: Forbidden",
          "000136": "HTTP Error 403: Forbidden",
          "000143": "HTTP Error 403: Forbidden",
          "000165": "HTTP Error 403: Forbidden",
          "000171": "HTTP Error 403: Forbidden",
          "000172": "HTTP Error 403: Forbidden",
          "000173": "HTTP Error 403: Forbidden",
          "000179": "HTTP Error 403: Forbidden",
          "000184": "HTTP Error 403: Forbidden",
          "000189": "HTTP Error 403: Forbidden",
          "000199": "HTTP Error 403: Forbidden",
          "000219": "HTTP Error 403: Forbidden",
          "000220": "HTTP Error 403: Forbidden",
          "000242": "HTTP Error 403: Forbidden",
          "000254": "HTTP Error 403: Forbidden",
          "000259": "HTTP Error 403: Forbidden",
          "000263": "HTTP Error 403: Forbidden",
          "000270": "HTTP Error 403: Forbidden",
          "000279": "HTTP Error 403: Forbidden",
          "000294": "HTTP Error 403: Forbidden",
          "000308": "HTTP Error 403: Forbidden",
          "000311": "HTTP Error 403: Forbidden",
          "000312": "HTTP Error 403: Forbidden",
          "000327": "HTTP Error 403: Forbidden",
          "000336": "HTTP Error 403: Forbidden",
          "000339": "HTTP Error 403: Forbidden",
          "000354": "HTTP Error 403: Forbidden",
          "000362": "HTTP Error 403: Forbidden",
          "000368": "HTTP Error 403: Forbidden",
          "000369": "HTTP Error 403: Forbidden",
          "000385": "HTTP Error 403: Forbidden",
          "000390": "HTTP Error 403: Forbidden",
          "000404": "HTTP Error 403: Forbidden",
          "000406": "HTTP Error 403: Forbidden",
          "000408": "HTTP Error 403: Forbidden",
          "000409": "HTTP Error 403: Forbidden",
          "000411": "HTTP Error 403: Forbidden",
          "000418": "HTTP Error 403: Forbidden",
          "000431": "HTTP Error 403: Forbidden",
          "000436": "HTTP Error 403: Forbidden",
          "000452": "HTTP Error 403: Forbidden",
          "000457": "HTTP Error 403: Forbidden",
          "000462": "HTTP Error 403: Forbidden",
          "000471": "HTTP Error 403: Forbidden",
          "000478": "HTTP Error 403: Forbidden",
          "000480": "HTTP Error 403: Forbidden",
          "000512": "HTTP Error 403: Forbidden",
          "000513": "HTTP Error 403: Forbidden",
          "000520": "HTTP Error 403: Forbidden",
          "000523": "HTTP Error 403: Forbidden",
          "000524": "HTTP Error 403: Forbidden",
          "000527": "HTTP Error 403: Forbidden",
          "000531": "HTTP Error 403: Forbidden",
          "000532": "HTTP Error 403: Forbidden",
          "000534": "HTTP Error 403: Forbidden",
          "000535": "HTTP Error 403: Forbidden",
          "000541": "HTTP Error 403: Forbidden",
          "000547": "HTTP Error 403: Forbidden",
          "000566": "HTTP Error 403: Forbidden",
          "000573": "HTTP Error 403: Forbidden",
          "000574": "HTTP Error 403: Forbidden",
          "000577": "HTTP Error 403: Forbidden",
          "000584": "HTTP Error 403: Forbidden",
          "000586": "HTTP Error 403: Forbidden",
          "000592": "HTTP Error 403: Forbidden",
          "000594": "HTTP Error 403: Forbidden",
          "000595": "HTTP Error 403: Forbidden",
          "000598": "HTTP Error 403: Forbidden",
          "000601": "HTTP Error 403: Forbidden",
          "000603": "HTTP Error 403: Forbidden",
          "000609": "HTTP Error 403: Forbidden",
          "000612": "HTTP Error 403: Forbidden",
          "000614": "HTTP Error 403: Forbidden",
          "000628": "HTTP Error 403: Forbidden",
          "000634": "HTTP Error 403: Forbidden",
          "000652": "HTTP Error 403: Forbidden",
          "000656": "HTTP Error 403: Forbidden",
          "000663": "HTTP Error 403: Forbidden",
          "000668": "HTTP Error 403: Forbidden",
          "000688": "HTTP Error 403: Forbidden",
          "000689": "HTTP Error 403: Forbidden",
          "000697": "HTTP Error 403: Forbidden",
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
          "004848": "could not convert string to float: '--'",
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
          "110005": "HTTP Error 403: Forbidden",
          "110008": "HTTP Error 403: Forbidden",
          "110009": "HTTP Error 403: Forbidden",
          "110012": "HTTP Error 403: Forbidden",
          "110013": "HTTP Error 403: Forbidden",
          "110015": "HTTP Error 403: Forbidden",
          "110017": "HTTP Error 403: Forbidden",
          "110021": "HTTP Error 403: Forbidden",
          "110022": "HTTP Error 403: Forbidden",
          "110023": "HTTP Error 403: Forbidden",
          "110025": "HTTP Error 403: Forbidden",
          "110026": "HTTP Error 403: Forbidden",
          "110027": "HTTP Error 403: Forbidden",
          "110029": "HTTP Error 403: Forbidden",
          "110030": "HTTP Error 403: Forbidden",
          "110031": "HTTP Error 403: Forbidden",
          "110035": "HTTP Error 403: Forbidden",
          "112002": "HTTP Error 403: Forbidden",
          "118002": "HTTP Error 403: Forbidden",
          "121002": "HTTP Error 403: Forbidden",
          "121003": "HTTP Error 403: Forbidden",
          "121005": "HTTP Error 403: Forbidden",
          "121006": "HTTP Error 403: Forbidden",
          "121008": "HTTP Error 403: Forbidden",
          "121009": "HTTP Error 403: Forbidden",
          "121010": "HTTP Error 403: Forbidden",
          "121012": "HTTP Error 403: Forbidden",
          "128112": "HTTP Error 403: Forbidden",
          "150103": "HTTP Error 403: Forbidden",
          "150968": "HTTP Error 403: Forbidden",
          "151001": "HTTP Error 403: Forbidden",
          "158042": "HTTP Error 403: Forbidden",
          "159100": "HTTP Error 403: Forbidden",
          "159202": "HTTP Error 403: Forbidden",
          "159303": "HTTP Error 403: Forbidden",
          "159329": "HTTP Error 403: Forbidden",
          "159338": "HTTP Error 403: Forbidden",
          "159501": "HTTP Error 403: Forbidden",
          "159502": "HTTP Error 403: Forbidden",
          "159509": "HTTP Error 403: Forbidden",
          "159511": "HTTP Error 403: Forbidden",
          "159513": "HTTP Error 403: Forbidden",
          "159516": "HTTP Error 403: Forbidden",
          "159518": "HTTP Error 403: Forbidden",
          "159519": "HTTP Error 403: Forbidden",
          "159529": "HTTP Error 403: Forbidden",
          "159532": "HTTP Error 403: Forbidden",
          "159557": "HTTP Error 403: Forbidden",
          "159561": "HTTP Error 403: Forbidden",
          "159577": "HTTP Error 403: Forbidden",
          "159593": "HTTP Error 403: Forbidden",
          "159605": "HTTP Error 403: Forbidden",
          "159607": "HTTP Error 403: Forbidden",
          "159611": "HTTP Error 403: Forbidden",
          "159612": "HTTP Error 403: Forbidden",
          "159615": "HTTP Error 403: Forbidden",
          "159632": "HTTP Error 403: Forbidden",
          "159655": "HTTP Error 403: Forbidden",
          "159659": "HTTP Error 403: Forbidden",
          "159660": "HTTP Error 403: Forbidden",
          "159663": "HTTP Error 403: Forbidden",
          "159665": "HTTP Error 403: Forbidden",
          "159666": "HTTP Error 403: Forbidden",
          "159667": "HTTP Error 403: Forbidden",
          "159687": "HTTP Error 403: Forbidden",
          "159688": "HTTP Error 403: Forbidden",
          "159690": "HTTP Error 403: Forbidden",
          "159695": "HTTP Error 403: Forbidden",
          "159696": "HTTP Error 403: Forbidden",
          "159699": "HTTP Error 403: Forbidden",
          "159740": "HTTP Error 403: Forbidden",
          "159741": "HTTP Error 403: Forbidden",
          "159742": "HTTP Error 403: Forbidden",
          "159747": "HTTP Error 403: Forbidden",
          "159750": "HTTP Error 403: Forbidden",
          "159755": "HTTP Error 403: Forbidden",
          "159787": "HTTP Error 403: Forbidden",
          "159811": "HTTP Error 403: Forbidden",
          "159822": "HTTP Error 403: Forbidden",
          "159850": "HTTP Error 403: Forbidden",
          "159866": "HTTP Error 403: Forbidden",
          "159869": "HTTP Error 403: Forbidden",
          "159892": "HTTP Error 403: Forbidden",
          "159901": "HTTP Error 403: Forbidden",
          "159909": "HTTP Error 403: Forbidden",
          "159915": "HTTP Error 403: Forbidden",
          "159920": "HTTP Error 403: Forbidden",
          "159928": "HTTP Error 403: Forbidden",
          "159937": "HTTP Error 403: Forbidden",
          "159941": "HTTP Error 403: Forbidden",
          "159957": "HTTP Error 403: Forbidden",
          "159958": "HTTP Error 403: Forbidden",
          "159961": "HTTP Error 403: Forbidden",
          "159964": "HTTP Error 403: Forbidden",
          "159967": "HTTP Error 403: Forbidden",
          "159968": "HTTP Error 403: Forbidden",
          "159971": "HTTP Error 403: Forbidden",
          "159973": "HTTP Error 403: Forbidden",
          "159977": "HTTP Error 403: Forbidden",
          "159985": "HTTP Error 403: Forbidden",
          "159992": "HTTP Error 403: Forbidden",
          "159995": "HTTP Error 403: Forbidden",
          "159996": "HTTP Error 403: Forbidden",
          "159998": "HTTP Error 403: Forbidden",
          "160105": "HTTP Error 403: Forbidden",
          "160106": "HTTP Error 403: Forbidden",
          "160127": "HTTP Error 403: Forbidden",
          "160133": "HTTP Error 403: Forbidden",
          "160137": "HTTP Error 403: Forbidden",
          "160140": "HTTP Error 403: Forbidden",
          "160141": "HTTP Error 403: Forbidden",
          "160213": "HTTP Error 403: Forbidden",
          "160221": "HTTP Error 403: Forbidden",
          "160222": "HTTP Error 403: Forbidden",
          "160324": "HTTP Error 403: Forbidden",
          "160416": "HTTP Error 403: Forbidden",
          "160505": "HTTP Error 403: Forbidden",
          "160512": "HTTP Error 403: Forbidden",
          "160513": "HTTP Error 403: Forbidden",
          "160517": "HTTP Error 403: Forbidden",
          "160518": "HTTP Error 403: Forbidden",
          "160603": "HTTP Error 403: Forbidden",
          "160605": "HTTP Error 403: Forbidden",
          "160607": "HTTP Error 403: Forbidden",
          "160610": "HTTP Error 403: Forbidden",
          "160613": "HTTP Error 403: Forbidden",
          "160618": "HTTP Error 403: Forbidden",
          "160620": "HTTP Error 403: Forbidden",
          "160624": "HTTP Error 403: Forbidden",
          "160626": "HTTP Error 403: Forbidden",
          "160627": "HTTP Error 403: Forbidden",
          "160706": "HTTP Error 403: Forbidden",
          "160717": "HTTP Error 403: Forbidden",
          "160723": "HTTP Error 403: Forbidden",
          "160806": "HTTP Error 403: Forbidden",
          "160807": "HTTP Error 403: Forbidden",
          "160813": "HTTP Error 403: Forbidden",
          "160916": "HTTP Error 403: Forbidden",
          "160918": "HTTP Error 403: Forbidden",
          "160919": "HTTP Error 403: Forbidden",
          "160924": "HTTP Error 403: Forbidden",
          "161005": "HTTP Error 403: Forbidden",
          "161010": "HTTP Error 403: Forbidden",
          "161015": "HTTP Error 403: Forbidden",
          "161017": "HTTP Error 403: Forbidden",
          "161019": "HTTP Error 403: Forbidden",
          "161029": "HTTP Error 403: Forbidden",
          "161037": "HTTP Error 403: Forbidden",
          "161039": "HTTP Error 403: Forbidden",
          "161115": "HTTP Error 403: Forbidden",
          "161121": "HTTP Error 403: Forbidden",
          "161124": "HTTP Error 403: Forbidden",
          "161125": "HTTP Error 403: Forbidden",
          "161126": "HTTP Error 403: Forbidden",
          "161127": "HTTP Error 403: Forbidden",
          "161128": "HTTP Error 403: Forbidden",
          "161129": "HTTP Error 403: Forbidden",
          "161130": "HTTP Error 403: Forbidden",
          "161132": "HTTP Error 403: Forbidden",
          "161217": "HTTP Error 403: Forbidden",
          "161219": "HTTP Error 403: Forbidden",
          "161222": "HTTP Error 403: Forbidden",
          "161225": "HTTP Error 403: Forbidden",
          "161505": "HTTP Error 403: Forbidden",
          "161604": "HTTP Error 403: Forbidden",
          "161606": "HTTP Error 403: Forbidden",
          "161607": "HTTP Error 403: Forbidden",
          "161611": "HTTP Error 403: Forbidden",
          "161613": "HTTP Error 403: Forbidden",
          "161626": "HTTP Error 403: Forbidden",
          "161631": "HTTP Error 403: Forbidden",
          "161706": "HTTP Error 403: Forbidden",
          "161715": "HTTP Error 403: Forbidden",
          "161723": "HTTP Error 403: Forbidden",
          "161724": "HTTP Error 403: Forbidden",
          "161725": "HTTP Error 403: Forbidden",
          "161729": "HTTP Error 403: Forbidden",
          "161810": "HTTP Error 403: Forbidden",
          "161831": "HTTP Error 403: Forbidden",
          "161903": "HTTP Error 403: Forbidden",
          "161907": "HTTP Error 403: Forbidden",
          "161908": "HTTP Error 403: Forbidden",
          "161912": "HTTP Error 403: Forbidden",
          "162006": "HTTP Error 403: Forbidden",
          "162102": "HTTP Error 403: Forbidden",
          "162105": "HTTP Error 403: Forbidden",
          "162201": "HTTP Error 403: Forbidden",
          "162204": "HTTP Error 403: Forbidden",
          "162208": "HTTP Error 403: Forbidden",
          "162210": "HTTP Error 403: Forbidden",
          "162213": "HTTP Error 403: Forbidden",
          "162214": "HTTP Error 403: Forbidden",
          "162216": "HTTP Error 403: Forbidden",
          "162411": "HTTP Error 403: Forbidden",
          "162415": "HTTP Error 403: Forbidden",
          "162607": "HTTP Error 403: Forbidden",
          "162719": "HTTP Error 403: Forbidden",
          "163003": "HTTP Error 403: Forbidden",
          "163005": "HTTP Error 403: Forbidden",
          "163110": "HTTP Error 403: Forbidden",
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
          "506009": "could not convert string to float: '--'",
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
          "519979": "HTTP Error 403: Forbidden",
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
      "attemptedAt": "2026-12-25T00:24:33+00:00",
      "exitCode": 0,
      "seconds": 1.48,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:33+00:00",
        "exitCode": 0,
        "seconds": 1.48,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:32+00:00",
      "exitCode": 0,
      "seconds": 31.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:32+00:00",
        "exitCode": 0,
        "seconds": 31.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:37+00:00",
      "exitCode": 0,
      "seconds": 1.35,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:37+00:00",
        "exitCode": 0,
        "seconds": 1.35,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-25T00:24:36+00:00",
      "exitCode": 1,
      "seconds": 0.53,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-25T00:24:36+00:00",
        "exitCode": 1,
        "seconds": 0.53,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:47+00:00",
      "exitCode": 0,
      "seconds": 0.6,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:47+00:00",
        "exitCode": 0,
        "seconds": 0.6,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-25T00:24:36+00:00",
      "exitCode": 0,
      "seconds": 0.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T00:24:36+00:00",
        "exitCode": 0,
        "seconds": 0.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-25T00:24:48+00:00"
};
