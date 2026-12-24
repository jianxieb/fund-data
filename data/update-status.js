var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:06:52+00:00",
      "asOf": "2026-12-23",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 69.25
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:06:52+00:00",
        "asOf": "2026-12-23",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 69.25
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:06:02+00:00",
      "exitCode": 0,
      "seconds": 19.25,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:06:02+00:00",
        "exitCode": 0,
        "seconds": 19.25,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-24T21:09:13+00:00",
      "exitCode": 0,
      "seconds": 1.83,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-24T21:09:13+00:00",
        "exitCode": 0,
        "seconds": 1.83,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-24T21:09:27+00:00",
      "exitCode": 0,
      "seconds": 0.67,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-24T21:09:27+00:00",
        "exitCode": 0,
        "seconds": 0.67,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:13+00:00",
      "records": 395,
      "asOf": "2026-12-24",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.76
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:13+00:00",
        "records": 395,
        "asOf": "2026-12-24",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.76
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-24T21:09:09+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:004685": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004685.html"
        },
        "fund:002910": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002910.html"
        },
        "fund:000940": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
        },
        "fund:001018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001018.html"
        },
        "fund:001194": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001194.html"
        },
        "fund:000480": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000480.html"
        },
        "fund:000628": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000628.html"
        },
        "fund:001917": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001917.html"
        },
        "fund:004206": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
        },
        "fund:005161": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005161.html"
        },
        "fund:005660": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
        },
        "fund:006551": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006551.html"
        },
        "fund:005903": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005903.html"
        },
        "fund:001048": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001048.html"
        },
        "fund:005310": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005310.html"
        },
        "fund:006025": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006025.html"
        },
        "fund:000534": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
        },
        "fund:002252": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002252.html"
        },
        "fund:260112": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260112.html"
        },
        "fund:003175": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003175.html"
        },
        "fund:002258": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002258.html"
        },
        "fund:002292": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002292.html"
        },
        "fund:000404": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000404.html"
        },
        "fund:005819": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
        },
        "fund:003822": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003822.html"
        },
        "fund:000742": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000742.html"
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
        "fund:006100": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006100.html"
        },
        "fund:000598": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
        },
        "fund:377240": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377240.html"
        },
        "fund:001072": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
        },
        "fund:002095": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002095.html"
        },
        "fund:005598": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005598.html"
        },
        "fund:260111": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260111.html"
        },
        "fund:003857": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003857.html"
        },
        "fund:005119": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005119.html"
        },
        "fund:002160": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002160.html"
        },
        "fund:003624": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003624.html"
        },
        "fund:020018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020018.html"
        },
        "fund:257070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257070.html"
        },
        "fund:003293": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
        },
        "fund:002446": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002446.html"
        },
        "fund:004958": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
        },
        "fund:000259": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000259.html"
        },
        "fund:001216": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001216.html"
        },
        "fund:002229": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002229.html"
        },
        "fund:240022": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240022.html"
        },
        "fund:004390": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
        },
        "fund:460007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460007.html"
        },
        "fund:005550": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005550.html"
        },
        "fund:002692": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002692.html"
        },
        "fund:000020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000020.html"
        },
        "fund:006081": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006081.html"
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
        "fund:003961": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003961.html"
        },
        "fund:002563": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002563.html"
        },
        "fund:003396": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003396.html"
        },
        "fund:001975": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001975.html"
        },
        "fund:006281": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006281.html"
        },
        "fund:481015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
        },
        "fund:001184": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001184.html"
        },
        "fund:000756": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
        },
        "fund:000354": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000354.html"
        },
        "fund:001103": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
        },
        "fund:002244": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002244.html"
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
        "fund:000327": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000327.html"
        },
        "fund:004890": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004890.html"
        },
        "fund:004818": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
        },
        "fund:260101": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260101.html"
        },
        "fund:000805": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
        },
        "fund:001070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001070.html"
        },
        "fund:002256": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002256.html"
        },
        "fund:501075": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
        },
        "fund:240011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
        },
        "fund:004138": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
        },
        "fund:375010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_375010.html"
        },
        "fund:002597": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002597.html"
        },
        "fund:004450": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004450.html"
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
        "fund:000263": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000263.html"
        },
        "fund:001244": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
        },
        "fund:002560": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002560.html"
        },
        "fund:002179": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002179.html"
        },
        "fund:006154": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006154.html"
        },
        "fund:002420": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
        },
        "fund:004393": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004393.html"
        },
        "fund:004640": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004640.html"
        },
        "fund:001044": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001044.html"
        },
        "fund:006158": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006158.html"
        },
        "fund:000803": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000803.html"
        },
        "fund:003501": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003501.html"
        },
        "fund:005794": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005794.html"
        },
        "fund:005457": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005457.html"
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
        "fund:000520": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000520.html"
        },
        "fund:001182": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001182.html"
        },
        "fund:005251": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005251.html"
        },
        "fund:005668": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
        },
        "fund:320005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320005.html"
        },
        "fund:001188": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
        },
        "fund:240002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240002.html"
        },
        "fund:450001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
        },
        "fund:005810": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005810.html"
        },
        "fund:001039": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001039.html"
        },
        "fund:501078": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501078.html"
        },
        "fund:003165": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003165.html"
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
        "fund:360016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
        },
        "fund:000603": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000603.html"
        },
        "fund:481010": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481010.html"
        },
        "fund:002121": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002121.html"
        },
        "fund:320015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
        },
        "fund:006257": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006257.html"
        },
        "fund:320011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320011.html"
        },
        "fund:000457": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000457.html"
        },
        "fund:002545": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002545.html"
        },
        "fund:004745": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004745.html"
        },
        "fund:000408": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
        },
        "fund:450002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450002.html"
        },
        "fund:501077": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
        },
        "fund:000547": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000547.html"
        },
        "fund:260115": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260115.html"
        },
        "fund:005268": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005268.html"
        },
        "fund:320001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320001.html"
        },
        "fund:001060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
        },
        "fund:000965": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000965.html"
        },
        "fund:005176": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
        },
        "fund:005616": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005616.html"
        },
        "fund:000939": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000939.html"
        },
        "fund:460009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460009.html"
        },
        "fund:006013": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
        },
        "fund:257030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257030.html"
        },
        "fund:002181": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002181.html"
        },
        "fund:005955": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005955.html"
        },
        "fund:005777": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005777.html"
        },
        "fund:290011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_290011.html"
        },
        "fund:255010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_255010.html"
        },
        "fund:020023": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020023.html"
        },
        "fund:005090": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
        },
        "fund:000173": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
        },
        "fund:481017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
        },
        "fund:450010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450010.html"
        },
        "fund:483003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_483003.html"
        },
        "fund:005840": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
        },
        "fund:002846": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002846.html"
        },
        "fund:240017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
        },
        "fund:006603": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006603.html"
        },
        "fund:003882": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003882.html"
        },
        "fund:002340": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002340.html"
        },
        "fund:001279": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
        },
        "fund:005421": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005421.html"
        },
        "fund:004986": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004986.html"
        },
        "fund:002001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002001.html"
        },
        "fund:000916": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000916.html"
        },
        "fund:001125": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001125.html"
        },
        "fund:450004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450004.html"
        },
        "fund:002124": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002124.html"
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
        "fund:002251": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002251.html"
        },
        "fund:000877": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000877.html"
        },
        "fund:377010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
        },
        "fund:002851": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002851.html"
        },
        "fund:002137": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002137.html"
        },
        "fund:002021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002021.html"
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
        "fund:001256": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001256.html"
        },
        "fund:005904": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005904.html"
        },
        "fund:000021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
        },
        "fund:003593": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003593.html"
        },
        "fund:000362": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000362.html"
        },
        "fund:000595": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000595.html"
        },
        "fund:002808": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002808.html"
        },
        "fund:005630": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
        },
        "fund:260103": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260103.html"
        },
        "fund:360011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
        },
        "fund:002358": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002358.html"
        },
        "fund:004476": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004476.html"
        },
        "fund:000270": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000270.html"
        },
        "fund:487021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
        },
        "fund:000061": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
        },
        "fund:420001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420001.html"
        },
        "fund:000199": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000199.html"
        },
        "fund:004905": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
        },
        "fund:000993": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
        },
        "fund:005742": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005742.html"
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
        "fund:006608": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006608.html"
        },
        "fund:005634": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005634.html"
        },
        "fund:270021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270021.html"
        },
        "fund:001313": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001313.html"
        },
        "fund:020015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020015.html"
        },
        "fund:002031": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002031.html"
        },
        "fund:001163": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
        },
        "fund:320016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320016.html"
        },
        "fund:005041": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
        },
        "fund:000029": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000029.html"
        },
        "fund:005738": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005738.html"
        },
        "fund:000612": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
        },
        "fund:004394": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
        },
        "fund:004119": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
        },
        "fund:005739": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005739.html"
        },
        "fund:288002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
        },
        "fund:005075": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005075.html"
        },
        "fund:000729": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000729.html"
        },
        "fund:001236": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001236.html"
        },
        "fund:020005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020005.html"
        },
        "fund:001980": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001980.html"
        },
        "fund:002345": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002345.html"
        },
        "fund:000336": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000336.html"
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
        "fund:001215": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
        },
        "fund:420003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420003.html"
        },
        "fund:000294": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000294.html"
        },
        "fund:320007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320007.html"
        },
        "fund:001126": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001126.html"
        },
        "fund:000532": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000532.html"
        },
        "fund:000279": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000279.html"
        },
        "fund:378010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
        },
        "fund:410001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
        },
        "fund:233011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233011.html"
        },
        "fund:360012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360012.html"
        },
        "fund:000524": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000524.html"
        },
        "fund:006371": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006371.html"
        },
        "fund:470008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470008.html"
        },
        "fund:000849": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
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
        "fund:004812": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004812.html"
        },
        "fund:005680": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
        },
        "fund:460005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
        },
        "fund:006218": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006218.html"
        },
        "fund:320022": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320022.html"
        },
        "fund:002168": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002168.html"
        },
        "fund:000566": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000566.html"
        },
        "fund:002562": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002562.html"
        },
        "fund:005927": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005927.html"
        },
        "fund:000711": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
        },
        "fund:003745": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003745.html"
        },
        "fund:398001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398001.html"
        },
        "fund:470021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470021.html"
        },
        "fund:001298": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001298.html"
        },
        "fund:000339": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000339.html"
        },
        "fund:005402": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005402.html"
        },
        "fund:379010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
        },
        "fund:001951": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001951.html"
        },
        "fund:310308": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310308.html"
        },
        "fund:006373": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006373.html"
        },
        "fund:006555": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006555.html"
        },
        "fund:501018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
        },
        "fund:006308": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006308.html"
        },
        "fund:002891": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002891.html"
        },
        "fund:005534": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005534.html"
        },
        "fund:003359": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003359.html"
        },
        "fund:501060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501060.html"
        },
        "fund:000368": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000368.html"
        },
        "fund:000835": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000835.html"
        },
        "fund:320010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320010.html"
        },
        "fund:000172": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000172.html"
        },
        "fund:006341": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006341.html"
        },
        "fund:512480": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512480.html"
        },
        "fund:512040": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512040.html"
        },
        "fund:512770": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
        },
        "fund:510180": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
        },
        "fund:510630": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510630.html"
        },
        "fund:000047": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
        },
        "fund:002924": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002924.html"
        },
        "fund:005717": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005717.html"
        },
        "fund:006150": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006150.html"
        },
        "fund:004427": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004427.html"
        },
        "fund:360013": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360013.html"
        },
        "fund:000385": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000385.html"
        },
        "fund:003133": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
        },
        "fund:005121": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
        },
        "fund:000171": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000171.html"
        },
        "fund:005908": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005908.html"
        },
        "fund:003401": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003401.html"
        },
        "fund:003504": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003504.html"
        },
        "fund:360008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360008.html"
        },
        "fund:000014": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
        },
        "fund:000184": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000184.html"
        },
        "fund:320021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320021.html"
        },
        "fund:240003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240003.html"
        },
        "fund:240018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240018.html"
        },
        "fund:000122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
        },
        "fund:240012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240012.html"
        },
        "fund:420102": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420102.html"
        },
        "fund:000254": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000254.html"
        },
        "fund:340009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340009.html"
        },
        "fund:000107": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000107.html"
        },
        "fund:001003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001003.html"
        },
        "fund:485105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
        },
        "fund:002738": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002738.html"
        },
        "fund:513310": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
        },
        "fund:501225": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501225.html"
        },
        "fund:501312": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501312.html"
        },
        "fund:019228": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019228.html"
        },
        "fund:018442": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
        },
        "fund:018167": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
        },
        "fund:018325": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018325.html"
        },
        "fund:018194": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
        },
        "fund:018124": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
        },
        "fund:501099": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
        },
        "fund:506009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_506009.html"
        },
        "fund:510300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510300.html"
        },
        "fund:510500": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
        },
        "fund:512100": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512100.html"
        },
        "fund:512010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
        },
        "fund:512800": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
        },
        "fund:512000": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512000.html"
        },
        "fund:512200": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512200.html"
        },
        "fund:512660": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512660.html"
        },
        "fund:512450": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
        },
        "fund:512070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
        },
        "fund:000614": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000614.html"
        },
        "fund:004243": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004243.html"
        },
        "fund:005613": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
        },
        "fund:005676": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005676.html"
        },
        "fund:006075": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006075.html"
        },
        "fund:006263": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006263.html"
        },
        "fund:006381": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006381.html"
        },
        "fund:018079": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018079.html"
        },
        "fund:018201": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018201.html"
        },
        "fund:018432": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018432.html"
        },
        "fund:018433": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018433.html"
        },
        "fund:018577": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018577.html"
        },
        "fund:018578": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
        },
        "fund:018853": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
        },
        "fund:018967": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018967.html"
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
        "fund:019173": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
        },
        "fund:019442": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
        },
        "fund:019455": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019455.html"
        },
        "fund:019495": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
        },
        "fund:019525": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019525.html"
        },
        "fund:019670": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019670.html"
        },
        "fund:019671": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
        },
        "fund:019737": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019737.html"
        },
        "fund:020516": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020516.html"
        },
        "fund:020634": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
        },
        "fund:020635": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
        },
        "fund:020713": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020713.html"
        },
        "fund:020743": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020743.html"
        },
        "fund:020989": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020989.html"
        },
        "fund:021000": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021000.html"
        },
        "fund:021053": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
        },
        "fund:021190": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021190.html"
        },
        "fund:021539": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021539.html"
        },
        "fund:021583": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021583.html"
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
        "fund:022647": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022647.html"
        },
        "fund:513010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
        },
        "fund:513030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
        },
        "fund:513050": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513050.html"
        },
        "fund:513080": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513080.html"
        },
        "fund:513170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
        },
        "fund:513180": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513180.html"
        },
        "fund:513210": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
        },
        "fund:513220": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513220.html"
        },
        "fund:513380": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
        },
        "fund:513400": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513400.html"
        },
        "fund:513520": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513520.html"
        },
        "fund:513580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
        },
        "fund:513730": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
        },
        "fund:513810": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513810.html"
        },
        "fund:513650": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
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
        "fund:513300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513300.html"
        },
        "fund:513390": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513390.html"
        },
        "fund:513110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
        },
        "fund:513290": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
        },
        "fund:006593": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006593.html"
        },
        "fund:005994": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
        },
        "fund:006048": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006048.html"
        },
        "fund:001050": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
        },
        "fund:006214": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
        },
        "fund:000478": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
        },
        "fund:000656": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000656.html"
        },
        "fund:001074": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001074.html"
        },
        "fund:001015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
        },
        "fund:002310": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002310.html"
        },
        "fund:004194": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004194.html"
        },
        "fund:005561": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
        },
        "fund:410008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-12-23",
          "sourceUrl": null
        }
      },
      "navUpdated": 1243,
      "navWarnings": {},
      "returnsUpdated": 1289,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-24T21:09:09+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:004685": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004685.html"
          },
          "fund:002910": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002910.html"
          },
          "fund:000940": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
          },
          "fund:001018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001018.html"
          },
          "fund:001194": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001194.html"
          },
          "fund:000480": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000480.html"
          },
          "fund:000628": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000628.html"
          },
          "fund:001917": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001917.html"
          },
          "fund:004206": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
          },
          "fund:005161": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005161.html"
          },
          "fund:005660": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
          },
          "fund:006551": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006551.html"
          },
          "fund:005903": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005903.html"
          },
          "fund:001048": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001048.html"
          },
          "fund:005310": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005310.html"
          },
          "fund:006025": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006025.html"
          },
          "fund:000534": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
          },
          "fund:002252": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002252.html"
          },
          "fund:260112": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260112.html"
          },
          "fund:003175": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003175.html"
          },
          "fund:002258": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002258.html"
          },
          "fund:002292": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002292.html"
          },
          "fund:000404": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000404.html"
          },
          "fund:005819": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005819.html"
          },
          "fund:003822": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003822.html"
          },
          "fund:000742": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000742.html"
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
          "fund:006100": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006100.html"
          },
          "fund:000598": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
          },
          "fund:377240": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377240.html"
          },
          "fund:001072": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
          },
          "fund:002095": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002095.html"
          },
          "fund:005598": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005598.html"
          },
          "fund:260111": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260111.html"
          },
          "fund:003857": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003857.html"
          },
          "fund:005119": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005119.html"
          },
          "fund:002160": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002160.html"
          },
          "fund:003624": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003624.html"
          },
          "fund:020018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020018.html"
          },
          "fund:257070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257070.html"
          },
          "fund:003293": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
          },
          "fund:002446": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002446.html"
          },
          "fund:004958": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
          },
          "fund:000259": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000259.html"
          },
          "fund:001216": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001216.html"
          },
          "fund:002229": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002229.html"
          },
          "fund:240022": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240022.html"
          },
          "fund:004390": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
          },
          "fund:460007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460007.html"
          },
          "fund:005550": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005550.html"
          },
          "fund:002692": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002692.html"
          },
          "fund:000020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000020.html"
          },
          "fund:006081": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006081.html"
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
          "fund:003961": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003961.html"
          },
          "fund:002563": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002563.html"
          },
          "fund:003396": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003396.html"
          },
          "fund:001975": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001975.html"
          },
          "fund:006281": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006281.html"
          },
          "fund:481015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
          },
          "fund:001184": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001184.html"
          },
          "fund:000756": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000756.html"
          },
          "fund:000354": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000354.html"
          },
          "fund:001103": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
          },
          "fund:002244": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002244.html"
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
          "fund:000327": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000327.html"
          },
          "fund:004890": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004890.html"
          },
          "fund:004818": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
          },
          "fund:260101": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260101.html"
          },
          "fund:000805": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
          },
          "fund:001070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001070.html"
          },
          "fund:002256": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002256.html"
          },
          "fund:501075": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
          },
          "fund:240011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
          },
          "fund:004138": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
          },
          "fund:375010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_375010.html"
          },
          "fund:002597": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002597.html"
          },
          "fund:004450": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004450.html"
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
          "fund:000263": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000263.html"
          },
          "fund:001244": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001244.html"
          },
          "fund:002560": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002560.html"
          },
          "fund:002179": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002179.html"
          },
          "fund:006154": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006154.html"
          },
          "fund:002420": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
          },
          "fund:004393": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004393.html"
          },
          "fund:004640": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004640.html"
          },
          "fund:001044": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001044.html"
          },
          "fund:006158": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006158.html"
          },
          "fund:000803": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000803.html"
          },
          "fund:003501": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003501.html"
          },
          "fund:005794": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005794.html"
          },
          "fund:005457": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005457.html"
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
          "fund:000520": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000520.html"
          },
          "fund:001182": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001182.html"
          },
          "fund:005251": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005251.html"
          },
          "fund:005668": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005668.html"
          },
          "fund:320005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320005.html"
          },
          "fund:001188": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001188.html"
          },
          "fund:240002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240002.html"
          },
          "fund:450001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
          },
          "fund:005810": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005810.html"
          },
          "fund:001039": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001039.html"
          },
          "fund:501078": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501078.html"
          },
          "fund:003165": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003165.html"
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
          "fund:360016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
          },
          "fund:000603": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000603.html"
          },
          "fund:481010": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481010.html"
          },
          "fund:002121": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002121.html"
          },
          "fund:320015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
          },
          "fund:006257": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006257.html"
          },
          "fund:320011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320011.html"
          },
          "fund:000457": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000457.html"
          },
          "fund:002545": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002545.html"
          },
          "fund:004745": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004745.html"
          },
          "fund:000408": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
          },
          "fund:450002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450002.html"
          },
          "fund:501077": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
          },
          "fund:000547": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000547.html"
          },
          "fund:260115": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260115.html"
          },
          "fund:005268": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005268.html"
          },
          "fund:320001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320001.html"
          },
          "fund:001060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
          },
          "fund:000965": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000965.html"
          },
          "fund:005176": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
          },
          "fund:005616": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005616.html"
          },
          "fund:000939": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000939.html"
          },
          "fund:460009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460009.html"
          },
          "fund:006013": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006013.html"
          },
          "fund:257030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257030.html"
          },
          "fund:002181": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002181.html"
          },
          "fund:005955": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005955.html"
          },
          "fund:005777": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005777.html"
          },
          "fund:290011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_290011.html"
          },
          "fund:255010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_255010.html"
          },
          "fund:020023": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020023.html"
          },
          "fund:005090": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
          },
          "fund:000173": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
          },
          "fund:481017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
          },
          "fund:450010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450010.html"
          },
          "fund:483003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_483003.html"
          },
          "fund:005840": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005840.html"
          },
          "fund:002846": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002846.html"
          },
          "fund:240017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
          },
          "fund:006603": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006603.html"
          },
          "fund:003882": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003882.html"
          },
          "fund:002340": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002340.html"
          },
          "fund:001279": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
          },
          "fund:005421": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005421.html"
          },
          "fund:004986": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004986.html"
          },
          "fund:002001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002001.html"
          },
          "fund:000916": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000916.html"
          },
          "fund:001125": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001125.html"
          },
          "fund:450004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450004.html"
          },
          "fund:002124": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002124.html"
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
          "fund:002251": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002251.html"
          },
          "fund:000877": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000877.html"
          },
          "fund:377010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
          },
          "fund:002851": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002851.html"
          },
          "fund:002137": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002137.html"
          },
          "fund:002021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002021.html"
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
          "fund:001256": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001256.html"
          },
          "fund:005904": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005904.html"
          },
          "fund:000021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
          },
          "fund:003593": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003593.html"
          },
          "fund:000362": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000362.html"
          },
          "fund:000595": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000595.html"
          },
          "fund:002808": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002808.html"
          },
          "fund:005630": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
          },
          "fund:260103": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260103.html"
          },
          "fund:360011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
          },
          "fund:002358": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002358.html"
          },
          "fund:004476": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004476.html"
          },
          "fund:000270": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000270.html"
          },
          "fund:487021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
          },
          "fund:000061": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
          },
          "fund:420001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420001.html"
          },
          "fund:000199": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000199.html"
          },
          "fund:004905": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
          },
          "fund:000993": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
          },
          "fund:005742": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005742.html"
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
          "fund:006608": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006608.html"
          },
          "fund:005634": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005634.html"
          },
          "fund:270021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270021.html"
          },
          "fund:001313": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001313.html"
          },
          "fund:020015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020015.html"
          },
          "fund:002031": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002031.html"
          },
          "fund:001163": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
          },
          "fund:320016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320016.html"
          },
          "fund:005041": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
          },
          "fund:000029": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000029.html"
          },
          "fund:005738": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005738.html"
          },
          "fund:000612": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
          },
          "fund:004394": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
          },
          "fund:004119": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
          },
          "fund:005739": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005739.html"
          },
          "fund:288002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
          },
          "fund:005075": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005075.html"
          },
          "fund:000729": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000729.html"
          },
          "fund:001236": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001236.html"
          },
          "fund:020005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020005.html"
          },
          "fund:001980": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001980.html"
          },
          "fund:002345": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002345.html"
          },
          "fund:000336": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000336.html"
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
          "fund:001215": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
          },
          "fund:420003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420003.html"
          },
          "fund:000294": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000294.html"
          },
          "fund:320007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320007.html"
          },
          "fund:001126": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001126.html"
          },
          "fund:000532": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000532.html"
          },
          "fund:000279": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000279.html"
          },
          "fund:378010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
          },
          "fund:410001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
          },
          "fund:233011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233011.html"
          },
          "fund:360012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360012.html"
          },
          "fund:000524": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000524.html"
          },
          "fund:006371": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006371.html"
          },
          "fund:470008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470008.html"
          },
          "fund:000849": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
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
          "fund:004812": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004812.html"
          },
          "fund:005680": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005680.html"
          },
          "fund:460005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
          },
          "fund:006218": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006218.html"
          },
          "fund:320022": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320022.html"
          },
          "fund:002168": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002168.html"
          },
          "fund:000566": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000566.html"
          },
          "fund:002562": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002562.html"
          },
          "fund:005927": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005927.html"
          },
          "fund:000711": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000711.html"
          },
          "fund:003745": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003745.html"
          },
          "fund:398001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_398001.html"
          },
          "fund:470021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470021.html"
          },
          "fund:001298": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001298.html"
          },
          "fund:000339": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000339.html"
          },
          "fund:005402": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005402.html"
          },
          "fund:379010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
          },
          "fund:001951": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001951.html"
          },
          "fund:310308": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310308.html"
          },
          "fund:006373": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006373.html"
          },
          "fund:006555": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006555.html"
          },
          "fund:501018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
          },
          "fund:006308": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006308.html"
          },
          "fund:002891": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002891.html"
          },
          "fund:005534": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005534.html"
          },
          "fund:003359": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003359.html"
          },
          "fund:501060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501060.html"
          },
          "fund:000368": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000368.html"
          },
          "fund:000835": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000835.html"
          },
          "fund:320010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320010.html"
          },
          "fund:000172": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000172.html"
          },
          "fund:006341": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006341.html"
          },
          "fund:512480": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512480.html"
          },
          "fund:512040": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512040.html"
          },
          "fund:512770": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
          },
          "fund:510180": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
          },
          "fund:510630": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510630.html"
          },
          "fund:000047": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
          },
          "fund:002924": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002924.html"
          },
          "fund:005717": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005717.html"
          },
          "fund:006150": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006150.html"
          },
          "fund:004427": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004427.html"
          },
          "fund:360013": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360013.html"
          },
          "fund:000385": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000385.html"
          },
          "fund:003133": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
          },
          "fund:005121": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
          },
          "fund:000171": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000171.html"
          },
          "fund:005908": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005908.html"
          },
          "fund:003401": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003401.html"
          },
          "fund:003504": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003504.html"
          },
          "fund:360008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360008.html"
          },
          "fund:000014": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
          },
          "fund:000184": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000184.html"
          },
          "fund:320021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320021.html"
          },
          "fund:240003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240003.html"
          },
          "fund:240018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240018.html"
          },
          "fund:000122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
          },
          "fund:240012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240012.html"
          },
          "fund:420102": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420102.html"
          },
          "fund:000254": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000254.html"
          },
          "fund:340009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340009.html"
          },
          "fund:000107": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000107.html"
          },
          "fund:001003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001003.html"
          },
          "fund:485105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
          },
          "fund:002738": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002738.html"
          },
          "fund:513310": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
          },
          "fund:501225": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501225.html"
          },
          "fund:501312": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501312.html"
          },
          "fund:019228": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019228.html"
          },
          "fund:018442": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
          },
          "fund:018167": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018167.html"
          },
          "fund:018325": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018325.html"
          },
          "fund:018194": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
          },
          "fund:018124": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
          },
          "fund:501099": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
          },
          "fund:506009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_506009.html"
          },
          "fund:510300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510300.html"
          },
          "fund:510500": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
          },
          "fund:512100": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512100.html"
          },
          "fund:512010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
          },
          "fund:512800": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
          },
          "fund:512000": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512000.html"
          },
          "fund:512200": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512200.html"
          },
          "fund:512660": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512660.html"
          },
          "fund:512450": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
          },
          "fund:512070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
          },
          "fund:000614": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000614.html"
          },
          "fund:004243": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004243.html"
          },
          "fund:005613": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
          },
          "fund:005676": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005676.html"
          },
          "fund:006075": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006075.html"
          },
          "fund:006263": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006263.html"
          },
          "fund:006381": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006381.html"
          },
          "fund:018079": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018079.html"
          },
          "fund:018201": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018201.html"
          },
          "fund:018432": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018432.html"
          },
          "fund:018433": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018433.html"
          },
          "fund:018577": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018577.html"
          },
          "fund:018578": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018578.html"
          },
          "fund:018853": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
          },
          "fund:018967": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018967.html"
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
          "fund:019173": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
          },
          "fund:019442": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019442.html"
          },
          "fund:019455": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019455.html"
          },
          "fund:019495": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
          },
          "fund:019525": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019525.html"
          },
          "fund:019670": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019670.html"
          },
          "fund:019671": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019671.html"
          },
          "fund:019737": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019737.html"
          },
          "fund:020516": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020516.html"
          },
          "fund:020634": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
          },
          "fund:020635": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
          },
          "fund:020713": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020713.html"
          },
          "fund:020743": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020743.html"
          },
          "fund:020989": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020989.html"
          },
          "fund:021000": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021000.html"
          },
          "fund:021053": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021053.html"
          },
          "fund:021190": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021190.html"
          },
          "fund:021539": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021539.html"
          },
          "fund:021583": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021583.html"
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
          "fund:022647": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022647.html"
          },
          "fund:513010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
          },
          "fund:513030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
          },
          "fund:513050": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513050.html"
          },
          "fund:513080": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513080.html"
          },
          "fund:513170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
          },
          "fund:513180": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513180.html"
          },
          "fund:513210": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
          },
          "fund:513220": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513220.html"
          },
          "fund:513380": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
          },
          "fund:513400": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513400.html"
          },
          "fund:513520": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513520.html"
          },
          "fund:513580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
          },
          "fund:513730": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
          },
          "fund:513810": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513810.html"
          },
          "fund:513650": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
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
          "fund:513300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513300.html"
          },
          "fund:513390": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513390.html"
          },
          "fund:513110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
          },
          "fund:513290": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
          },
          "fund:006593": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006593.html"
          },
          "fund:005994": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
          },
          "fund:006048": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006048.html"
          },
          "fund:001050": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
          },
          "fund:006214": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
          },
          "fund:000478": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
          },
          "fund:000656": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000656.html"
          },
          "fund:001074": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001074.html"
          },
          "fund:001015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
          },
          "fund:002310": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002310.html"
          },
          "fund:004194": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004194.html"
          },
          "fund:005561": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
          },
          "fund:410008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-12-23",
            "sourceUrl": null
          }
        },
        "navUpdated": 1243,
        "navWarnings": {},
        "returnsUpdated": 1289,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:06:09+00:00",
      "asOf": "2026-12-24",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 26.43
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:06:09+00:00",
        "asOf": "2026-12-24",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 26.43
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:14+00:00",
      "exitCode": 0,
      "seconds": 0.12,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:14+00:00",
        "exitCode": 0,
        "seconds": 0.12,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:16+00:00",
      "exitCode": 0,
      "seconds": 2.04,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:16+00:00",
        "exitCode": 0,
        "seconds": 2.04,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:17+00:00",
      "exitCode": 0,
      "seconds": 2.42,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:17+00:00",
        "exitCode": 0,
        "seconds": 2.42,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:25+00:00",
      "exitCode": 0,
      "seconds": 4.08,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:25+00:00",
        "exitCode": 0,
        "seconds": 4.08,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:20+00:00",
      "exitCode": 0,
      "seconds": 5.56,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:20+00:00",
        "exitCode": 0,
        "seconds": 5.56,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-24T21:09:21+00:00",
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
        "seconds": 6.67
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-24T21:09:21+00:00",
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
          "seconds": 6.67
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-24T21:05:42+00:00",
      "mode": "online",
      "records": 889,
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
        "001917": "HTTP Error 403: Forbidden",
        "001933": "HTTP Error 403: Forbidden",
        "001951": "HTTP Error 403: Forbidden",
        "001955": "HTTP Error 403: Forbidden",
        "001956": "HTTP Error 403: Forbidden",
        "001959": "HTTP Error 403: Forbidden",
        "001974": "HTTP Error 403: Forbidden",
        "001975": "HTTP Error 403: Forbidden",
        "001980": "HTTP Error 403: Forbidden",
        "001985": "HTTP Error 403: Forbidden",
        "001990": "HTTP Error 403: Forbidden",
        "002001": "HTTP Error 403: Forbidden",
        "002011": "HTTP Error 403: Forbidden",
        "002021": "HTTP Error 403: Forbidden",
        "002031": "HTTP Error 403: Forbidden",
        "002049": "HTTP Error 403: Forbidden",
        "002064": "HTTP Error 403: Forbidden",
        "002095": "HTTP Error 403: Forbidden",
        "002121": "HTTP Error 403: Forbidden",
        "002124": "HTTP Error 403: Forbidden",
        "002125": "HTTP Error 403: Forbidden",
        "002137": "HTTP Error 403: Forbidden",
        "002152": "HTTP Error 403: Forbidden",
        "002160": "HTTP Error 403: Forbidden",
        "002168": "HTTP Error 403: Forbidden",
        "002179": "HTTP Error 403: Forbidden",
        "002181": "HTTP Error 403: Forbidden",
        "002190": "HTTP Error 403: Forbidden",
        "002210": "HTTP Error 403: Forbidden",
        "002229": "HTTP Error 403: Forbidden",
        "002236": "HTTP Error 403: Forbidden",
        "002244": "HTTP Error 403: Forbidden",
        "002251": "HTTP Error 403: Forbidden",
        "002252": "HTTP Error 403: Forbidden",
        "002256": "HTTP Error 403: Forbidden",
        "002258": "HTTP Error 403: Forbidden",
        "002272": "HTTP Error 403: Forbidden",
        "002281": "HTTP Error 403: Forbidden",
        "002288": "HTTP Error 403: Forbidden",
        "002289": "HTTP Error 403: Forbidden",
        "002291": "HTTP Error 403: Forbidden",
        "002292": "HTTP Error 403: Forbidden",
        "002300": "HTTP Error 403: Forbidden",
        "002310": "HTTP Error 403: Forbidden",
        "002311": "HTTP Error 403: Forbidden",
        "002340": "HTTP Error 403: Forbidden",
        "002345": "HTTP Error 403: Forbidden",
        "002350": "HTTP Error 403: Forbidden",
        "002351": "HTTP Error 403: Forbidden",
        "002358": "HTTP Error 403: Forbidden",
        "002405": "HTTP Error 403: Forbidden",
        "002407": "HTTP Error 403: Forbidden",
        "002420": "HTTP Error 403: Forbidden",
        "002446": "HTTP Error 403: Forbidden",
        "002450": "HTTP Error 403: Forbidden",
        "002459": "HTTP Error 403: Forbidden",
        "002482": "HTTP Error 403: Forbidden",
        "002537": "HTTP Error 403: Forbidden",
        "002542": "HTTP Error 403: Forbidden",
        "002545": "HTTP Error 403: Forbidden",
        "002560": "HTTP Error 403: Forbidden",
        "002562": "HTTP Error 403: Forbidden",
        "002563": "HTTP Error 403: Forbidden",
        "002597": "HTTP Error 403: Forbidden",
        "002620": "HTTP Error 403: Forbidden",
        "002669": "HTTP Error 403: Forbidden",
        "002692": "HTTP Error 403: Forbidden",
        "002738": "HTTP Error 403: Forbidden",
        "002768": "HTTP Error 403: Forbidden",
        "002770": "HTTP Error 403: Forbidden",
        "002772": "HTTP Error 403: Forbidden",
        "002801": "HTTP Error 403: Forbidden",
        "002808": "HTTP Error 403: Forbidden",
        "002833": "HTTP Error 403: Forbidden",
        "002846": "HTTP Error 403: Forbidden",
        "002851": "HTTP Error 403: Forbidden",
        "002891": "HTTP Error 403: Forbidden",
        "002900": "HTTP Error 403: Forbidden",
        "002910": "HTTP Error 403: Forbidden",
        "002924": "HTTP Error 403: Forbidden",
        "002969": "HTTP Error 403: Forbidden",
        "002980": "HTTP Error 403: Forbidden",
        "003015": "HTTP Error 403: Forbidden",
        "003016": "HTTP Error 403: Forbidden",
        "003025": "HTTP Error 403: Forbidden",
        "003032": "HTTP Error 403: Forbidden",
        "003069": "HTTP Error 403: Forbidden",
        "003092": "HTTP Error 403: Forbidden",
        "003133": "HTTP Error 403: Forbidden",
        "003165": "HTTP Error 403: Forbidden",
        "003175": "HTTP Error 403: Forbidden",
        "003291": "HTTP Error 403: Forbidden",
        "003293": "HTTP Error 403: Forbidden",
        "003304": "HTTP Error 403: Forbidden",
        "003359": "HTTP Error 403: Forbidden",
        "003378": "HTTP Error 403: Forbidden",
        "003396": "HTTP Error 403: Forbidden",
        "003401": "HTTP Error 403: Forbidden",
        "003501": "HTTP Error 403: Forbidden",
        "003504": "HTTP Error 403: Forbidden",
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
        "513850": "HTTP Error 403: Forbidden"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-24T21:05:42+00:00",
        "mode": "online",
        "records": 889,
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
          "001917": "HTTP Error 403: Forbidden",
          "001933": "HTTP Error 403: Forbidden",
          "001951": "HTTP Error 403: Forbidden",
          "001955": "HTTP Error 403: Forbidden",
          "001956": "HTTP Error 403: Forbidden",
          "001959": "HTTP Error 403: Forbidden",
          "001974": "HTTP Error 403: Forbidden",
          "001975": "HTTP Error 403: Forbidden",
          "001980": "HTTP Error 403: Forbidden",
          "001985": "HTTP Error 403: Forbidden",
          "001990": "HTTP Error 403: Forbidden",
          "002001": "HTTP Error 403: Forbidden",
          "002011": "HTTP Error 403: Forbidden",
          "002021": "HTTP Error 403: Forbidden",
          "002031": "HTTP Error 403: Forbidden",
          "002049": "HTTP Error 403: Forbidden",
          "002064": "HTTP Error 403: Forbidden",
          "002095": "HTTP Error 403: Forbidden",
          "002121": "HTTP Error 403: Forbidden",
          "002124": "HTTP Error 403: Forbidden",
          "002125": "HTTP Error 403: Forbidden",
          "002137": "HTTP Error 403: Forbidden",
          "002152": "HTTP Error 403: Forbidden",
          "002160": "HTTP Error 403: Forbidden",
          "002168": "HTTP Error 403: Forbidden",
          "002179": "HTTP Error 403: Forbidden",
          "002181": "HTTP Error 403: Forbidden",
          "002190": "HTTP Error 403: Forbidden",
          "002210": "HTTP Error 403: Forbidden",
          "002229": "HTTP Error 403: Forbidden",
          "002236": "HTTP Error 403: Forbidden",
          "002244": "HTTP Error 403: Forbidden",
          "002251": "HTTP Error 403: Forbidden",
          "002252": "HTTP Error 403: Forbidden",
          "002256": "HTTP Error 403: Forbidden",
          "002258": "HTTP Error 403: Forbidden",
          "002272": "HTTP Error 403: Forbidden",
          "002281": "HTTP Error 403: Forbidden",
          "002288": "HTTP Error 403: Forbidden",
          "002289": "HTTP Error 403: Forbidden",
          "002291": "HTTP Error 403: Forbidden",
          "002292": "HTTP Error 403: Forbidden",
          "002300": "HTTP Error 403: Forbidden",
          "002310": "HTTP Error 403: Forbidden",
          "002311": "HTTP Error 403: Forbidden",
          "002340": "HTTP Error 403: Forbidden",
          "002345": "HTTP Error 403: Forbidden",
          "002350": "HTTP Error 403: Forbidden",
          "002351": "HTTP Error 403: Forbidden",
          "002358": "HTTP Error 403: Forbidden",
          "002405": "HTTP Error 403: Forbidden",
          "002407": "HTTP Error 403: Forbidden",
          "002420": "HTTP Error 403: Forbidden",
          "002446": "HTTP Error 403: Forbidden",
          "002450": "HTTP Error 403: Forbidden",
          "002459": "HTTP Error 403: Forbidden",
          "002482": "HTTP Error 403: Forbidden",
          "002537": "HTTP Error 403: Forbidden",
          "002542": "HTTP Error 403: Forbidden",
          "002545": "HTTP Error 403: Forbidden",
          "002560": "HTTP Error 403: Forbidden",
          "002562": "HTTP Error 403: Forbidden",
          "002563": "HTTP Error 403: Forbidden",
          "002597": "HTTP Error 403: Forbidden",
          "002620": "HTTP Error 403: Forbidden",
          "002669": "HTTP Error 403: Forbidden",
          "002692": "HTTP Error 403: Forbidden",
          "002738": "HTTP Error 403: Forbidden",
          "002768": "HTTP Error 403: Forbidden",
          "002770": "HTTP Error 403: Forbidden",
          "002772": "HTTP Error 403: Forbidden",
          "002801": "HTTP Error 403: Forbidden",
          "002808": "HTTP Error 403: Forbidden",
          "002833": "HTTP Error 403: Forbidden",
          "002846": "HTTP Error 403: Forbidden",
          "002851": "HTTP Error 403: Forbidden",
          "002891": "HTTP Error 403: Forbidden",
          "002900": "HTTP Error 403: Forbidden",
          "002910": "HTTP Error 403: Forbidden",
          "002924": "HTTP Error 403: Forbidden",
          "002969": "HTTP Error 403: Forbidden",
          "002980": "HTTP Error 403: Forbidden",
          "003015": "HTTP Error 403: Forbidden",
          "003016": "HTTP Error 403: Forbidden",
          "003025": "HTTP Error 403: Forbidden",
          "003032": "HTTP Error 403: Forbidden",
          "003069": "HTTP Error 403: Forbidden",
          "003092": "HTTP Error 403: Forbidden",
          "003133": "HTTP Error 403: Forbidden",
          "003165": "HTTP Error 403: Forbidden",
          "003175": "HTTP Error 403: Forbidden",
          "003291": "HTTP Error 403: Forbidden",
          "003293": "HTTP Error 403: Forbidden",
          "003304": "HTTP Error 403: Forbidden",
          "003359": "HTTP Error 403: Forbidden",
          "003378": "HTTP Error 403: Forbidden",
          "003396": "HTTP Error 403: Forbidden",
          "003401": "HTTP Error 403: Forbidden",
          "003501": "HTTP Error 403: Forbidden",
          "003504": "HTTP Error 403: Forbidden",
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
          "513850": "HTTP Error 403: Forbidden"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:11+00:00",
      "exitCode": 0,
      "seconds": 1.91,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:11+00:00",
        "exitCode": 0,
        "seconds": 1.91,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:09+00:00",
      "exitCode": 0,
      "seconds": 36.83,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:09+00:00",
        "exitCode": 0,
        "seconds": 36.83,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:16+00:00",
      "exitCode": 0,
      "seconds": 1.69,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:16+00:00",
        "exitCode": 0,
        "seconds": 1.69,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-24T21:09:15+00:00",
      "exitCode": 1,
      "seconds": 0.7,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-24T21:09:15+00:00",
        "exitCode": 1,
        "seconds": 0.7,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:26+00:00",
      "exitCode": 0,
      "seconds": 1.42,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:26+00:00",
        "exitCode": 0,
        "seconds": 1.42,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-24T21:09:15+00:00",
      "exitCode": 0,
      "seconds": 0.47,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T21:09:15+00:00",
        "exitCode": 0,
        "seconds": 0.47,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-24T21:09:27+00:00"
};
