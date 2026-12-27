var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:07:31+00:00",
      "asOf": "2026-12-24",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 86.4
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:07:31+00:00",
        "asOf": "2026-12-24",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 86.4
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:06:55+00:00",
      "exitCode": 0,
      "seconds": 50.72,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:06:55+00:00",
        "exitCode": 0,
        "seconds": 50.72,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-27T21:10:08+00:00",
      "exitCode": 0,
      "seconds": 2.43,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-27T21:10:08+00:00",
        "exitCode": 0,
        "seconds": 2.43,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-27T21:10:22+00:00",
      "exitCode": 0,
      "seconds": 0.82,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-27T21:10:22+00:00",
        "exitCode": 0,
        "seconds": 0.82,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:08+00:00",
      "records": 395,
      "asOf": "2026-12-25",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.31
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:08+00:00",
        "records": 395,
        "asOf": "2026-12-25",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 2.31
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-27T21:10:03+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:004685": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004685.html"
        },
        "fund:005094": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005094.html"
        },
        "fund:000940": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
        },
        "fund:002450": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002450.html"
        },
        "fund:001076": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001076.html"
        },
        "fund:161912": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161912.html"
        },
        "fund:000480": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000480.html"
        },
        "fund:000628": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000628.html"
        },
        "fund:001322": {
          "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001322.html"
        },
        "fund:007346": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007346.html"
        },
        "fund:001917": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001917.html"
        },
        "fund:720001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720001.html"
        },
        "fund:166301": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166301.html"
        },
        "fund:007343": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
        },
        "fund:004206": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
        },
        "fund:163415": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
        },
        "fund:001208": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001208.html"
        },
        "fund:005660": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
        },
        "fund:002980": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002980.html"
        },
        "fund:166002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166002.html"
        },
        "fund:002833": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002833.html"
        },
        "fund:000534": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
        },
        "fund:000242": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
        },
        "fund:004320": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004320.html"
        },
        "fund:260112": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260112.html"
        },
        "fund:003175": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003175.html"
        },
        "fund:630002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630002.html"
        },
        "fund:002770": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002770.html"
        },
        "fund:180031": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180031.html"
        },
        "fund:167002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_167002.html"
        },
        "fund:003822": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003822.html"
        },
        "fund:000742": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000742.html"
        },
        "fund:001170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
        },
        "fund:000006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000006.html"
        },
        "fund:004475": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004475.html"
        },
        "fund:000598": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
        },
        "fund:007449": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007449.html"
        },
        "fund:001959": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001959.html"
        },
        "fund:160613": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160613.html"
        },
        "fund:007490": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007490.html"
        },
        "fund:001072": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
        },
        "fund:002095": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002095.html"
        },
        "fund:260111": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260111.html"
        },
        "fund:202213": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202213.html"
        },
        "fund:000418": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
        },
        "fund:003857": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003857.html"
        },
        "fund:519644": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519644.html"
        },
        "fund:501015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501015.html"
        },
        "fund:519181": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519181.html"
        },
        "fund:004814": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004814.html"
        },
        "fund:004616": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004616.html"
        },
        "fund:121010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121010.html"
        },
        "fund:005299": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005299.html"
        },
        "fund:003624": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003624.html"
        },
        "fund:162201": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162201.html"
        },
        "fund:519185": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
        },
        "fund:257070": {
          "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257070.html"
        },
        "fund:003293": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
        },
        "fund:004448": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004448.html"
        },
        "fund:002446": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002446.html"
        },
        "fund:004958": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
        },
        "fund:000259": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000259.html"
        },
        "fund:270028": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270028.html"
        },
        "fund:004423": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004423.html"
        },
        "fund:519704": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519704.html"
        },
        "fund:240022": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240022.html"
        },
        "fund:310358": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310358.html"
        },
        "fund:004390": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
        },
        "fund:000020": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000020.html"
        },
        "fund:002281": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002281.html"
        },
        "fund:001117": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001117.html"
        },
        "fund:000165": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000165.html"
        },
        "fund:000663": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000663.html"
        },
        "fund:003961": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003961.html"
        },
        "fund:202023": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202023.html"
        },
        "fund:519688": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519688.html"
        },
        "fund:000828": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000828.html"
        },
        "fund:257020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257020.html"
        },
        "fund:007639": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007639.html"
        },
        "fund:001985": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001985.html"
        },
        "fund:121006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121006.html"
        },
        "fund:487016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487016.html"
        },
        "fund:000577": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000577.html"
        },
        "fund:519712": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
        },
        "fund:673141": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
        },
        "fund:164205": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164205.html"
        },
        "fund:000717": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
        },
        "fund:001103": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
        },
        "fund:002244": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002244.html"
        },
        "fund:519700": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519700.html"
        },
        "fund:000739": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
        },
        "fund:161706": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161706.html"
        },
        "fund:004604": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004604.html"
        },
        "fund:001198": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001198.html"
        },
        "fund:202027": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202027.html"
        },
        "fund:001167": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001167.html"
        },
        "fund:004818": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
        },
        "fund:163804": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
        },
        "fund:260117": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260117.html"
        },
        "fund:000805": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
        },
        "fund:000462": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000462.html"
        },
        "fund:001070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001070.html"
        },
        "fund:110023": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110023.html"
        },
        "fund:501075": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
        },
        "fund:240011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
        },
        "fund:004138": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
        },
        "fund:160603": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160603.html"
        },
        "fund:002597": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002597.html"
        },
        "fund:006879": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006879.html"
        },
        "fund:540010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540010.html"
        },
        "fund:001008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
        },
        "fund:166005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166005.html"
        },
        "fund:002542": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002542.html"
        },
        "fund:519909": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
        },
        "fund:001990": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001990.html"
        },
        "fund:002560": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002560.html"
        },
        "fund:370027": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370027.html"
        },
        "fund:952004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_952004.html"
        },
        "fund:004357": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004357.html"
        },
        "fund:519698": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519698.html"
        },
        "fund:002420": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
        },
        "fund:580009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
        },
        "fund:004707": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004707.html"
        },
        "fund:002482": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002482.html"
        },
        "fund:004640": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004640.html"
        },
        "fund:160324": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160324.html"
        },
        "fund:673060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673060.html"
        },
        "fund:003501": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003501.html"
        },
        "fund:161219": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161219.html"
        },
        "fund:005472": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005472.html"
        },
        "fund:001181": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001181.html"
        },
        "fund:005001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005001.html"
        },
        "fund:519995": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519995.html"
        },
        "fund:320005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320005.html"
        },
        "fund:000823": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000823.html"
        },
        "fund:001186": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
        },
        "fund:005128": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005128.html"
        },
        "fund:007340": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007340.html"
        },
        "fund:450001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
        },
        "fund:000601": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
        },
        "fund:000082": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000082.html"
        },
        "fund:002772": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002772.html"
        },
        "fund:007460": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007460.html"
        },
        "fund:169104": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
        },
        "fund:217021": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217021.html"
        },
        "fund:519997": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519997.html"
        },
        "fund:160919": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160919.html"
        },
        "fund:006648": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006648.html"
        },
        "fund:005267": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005267.html"
        },
        "fund:000609": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000609.html"
        },
        "fund:163807": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163807.html"
        },
        "fund:001105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
        },
        "fund:000573": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000573.html"
        },
        "fund:360016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
        },
        "fund:002768": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002768.html"
        },
        "fund:003025": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003025.html"
        },
        "fund:002121": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002121.html"
        },
        "fund:450009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450009.html"
        },
        "fund:320015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
        },
        "fund:002049": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002049.html"
        },
        "fund:002545": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002545.html"
        },
        "fund:004745": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004745.html"
        },
        "fund:000408": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
        },
        "fund:004148": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004148.html"
        },
        "fund:007349": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007349.html"
        },
        "fund:004075": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004075.html"
        },
        "fund:501077": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
        },
        "fund:206009": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206009.html"
        },
        "fund:004641": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004641.html"
        },
        "fund:217013": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217013.html"
        },
        "fund:005268": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005268.html"
        },
        "fund:320001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320001.html"
        },
        "fund:001227": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001227.html"
        },
        "fund:001060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
        },
        "fund:002537": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002537.html"
        },
        "fund:519198": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
        },
        "fund:005399": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005399.html"
        },
        "fund:519756": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519756.html"
        },
        "fund:005176": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
        },
        "fund:460009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460009.html"
        },
        "fund:519029": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519029.html"
        },
        "fund:160106": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160106.html"
        },
        "fund:000219": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000219.html"
        },
        "fund:002801": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002801.html"
        },
        "fund:240004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240004.html"
        },
        "fund:000778": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000778.html"
        },
        "fund:161005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161005.html"
        },
        "fund:255010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_255010.html"
        },
        "fund:160605": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160605.html"
        },
        "fund:001974": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001974.html"
        },
        "fund:000592": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000592.html"
        },
        "fund:000136": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000136.html"
        },
        "fund:160610": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160610.html"
        },
        "fund:005090": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
        },
        "fund:000173": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
        },
        "fund:450010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450010.html"
        },
        "fund:112002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_112002.html"
        },
        "fund:206012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206012.html"
        },
        "fund:005635": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005635.html"
        },
        "fund:519033": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519033.html"
        },
        "fund:240017": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
        },
        "fund:003882": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003882.html"
        },
        "fund:519908": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519908.html"
        },
        "fund:002340": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002340.html"
        },
        "fund:519672": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519672.html"
        },
        "fund:673010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673010.html"
        },
        "fund:001279": {
          "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
        },
        "fund:001053": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001053.html"
        },
        "fund:004986": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004986.html"
        },
        "fund:005225": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005225.html"
        },
        "fund:163402": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163402.html"
        },
        "fund:000541": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000541.html"
        },
        "fund:160607": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160607.html"
        },
        "fund:001125": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001125.html"
        },
        "fund:540007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
        },
        "fund:000751": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000751.html"
        },
        "fund:007271": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007271.html"
        },
        "fund:450004": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450004.html"
        },
        "fund:002124": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002124.html"
        },
        "fund:519019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519019.html"
        },
        "fund:162006": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162006.html"
        },
        "fund:377010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
        },
        "fund:519020": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519020.html"
        },
        "fund:002288": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002288.html"
        },
        "fund:002851": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002851.html"
        },
        "fund:210004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210004.html"
        },
        "fund:540006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540006.html"
        },
        "fund:519017": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519017.html"
        },
        "fund:240005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240005.html"
        },
        "fund:005109": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005109.html"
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
        "fund:002210": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002210.html"
        },
        "fund:007119": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007119.html"
        },
        "fund:180012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
        },
        "fund:519120": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519120.html"
        },
        "fund:000021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
        },
        "fund:180001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180001.html"
        },
        "fund:519069": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519069.html"
        },
        "fund:003291": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003291.html"
        },
        "fund:000595": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000595.html"
        },
        "fund:005630": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
        },
        "fund:001156": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
        },
        "fund:160627": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160627.html"
        },
        "fund:005009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005009.html"
        },
        "fund:001173": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001173.html"
        },
        "fund:260103": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260103.html"
        },
        "fund:360011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
        },
        "fund:180010": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180010.html"
        },
        "fund:003516": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003516.html"
        },
        "fund:202011": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
        },
        "fund:487021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
        },
        "fund:166019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166019.html"
        },
        "fund:007470": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007470.html"
        },
        "fund:000061": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
        },
        "fund:160127": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160127.html"
        },
        "fund:420001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420001.html"
        },
        "fund:240020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240020.html"
        },
        "fund:206002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206002.html"
        },
        "fund:410007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410007.html"
        },
        "fund:690001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
        },
        "fund:660003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660003.html"
        },
        "fund:004905": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
        },
        "fund:000993": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
        },
        "fund:373020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_373020.html"
        },
        "fund:530003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
        },
        "fund:004848": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
        },
        "fund:000824": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
        },
        "fund:530012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530012.html"
        },
        "fund:000727": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
        },
        "fund:000584": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000584.html"
        },
        "fund:169101": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
        },
        "fund:519015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519015.html"
        },
        "fund:001163": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
        },
        "fund:320016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320016.html"
        },
        "fund:005041": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
        },
        "fund:162208": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162208.html"
        },
        "fund:519975": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
        },
        "fund:000612": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
        },
        "fund:004394": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
        },
        "fund:004119": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
        },
        "fund:168601": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_168601.html"
        },
        "fund:501051": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501051.html"
        },
        "fund:288002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
        },
        "fund:450003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450003.html"
        },
        "fund:001933": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001933.html"
        },
        "fund:006796": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006796.html"
        },
        "fund:217001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217001.html"
        },
        "fund:163417": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163417.html"
        },
        "fund:000831": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000831.html"
        },
        "fund:000083": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000083.html"
        },
        "fund:590006": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590006.html"
        },
        "fund:169102": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169102.html"
        },
        "fund:001728": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001728.html"
        },
        "fund:000127": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000127.html"
        },
        "fund:630016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
        },
        "fund:160918": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160918.html"
        },
        "fund:001215": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
        },
        "fund:420003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420003.html"
        },
        "fund:320007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320007.html"
        },
        "fund:163810": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163810.html"
        },
        "fund:000532": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000532.html"
        },
        "fund:660005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
        },
        "fund:007345": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007345.html"
        },
        "fund:378010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
        },
        "fund:410001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
        },
        "fund:000535": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000535.html"
        },
        "fund:004698": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004698.html"
        },
        "fund:360012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360012.html"
        },
        "fund:000524": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000524.html"
        },
        "fund:660001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660001.html"
        },
        "fund:161729": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161729.html"
        },
        "fund:519670": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519670.html"
        },
        "fund:180018": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180018.html"
        },
        "fund:003069": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003069.html"
        },
        "fund:519150": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519150.html"
        },
        "fund:000849": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
        },
        "fund:519018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
        },
        "fund:002620": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002620.html"
        },
        "fund:001171": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001171.html"
        },
        "fund:001009": {
          "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001009.html"
        },
        "fund:005544": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005544.html"
        },
        "fund:004812": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004812.html"
        },
        "fund:260108": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260108.html"
        },
        "fund:660012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660012.html"
        },
        "fund:002011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002011.html"
        },
        "fund:460005": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
        },
        "fund:110022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110022.html"
        },
        "fund:004263": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004263.html"
        },
        "fund:200001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
        },
        "fund:519025": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519025.html"
        },
        "fund:002168": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002168.html"
        },
        "fund:163110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163110.html"
        },
        "fund:229002": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_229002.html"
        },
        "fund:002300": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002300.html"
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
        "fund:519690": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519690.html"
        },
        "fund:000924": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
        },
        "fund:000452": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000452.html"
        },
        "fund:233007": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233007.html"
        },
        "fund:530001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530001.html"
        },
        "fund:003984": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003984.html"
        },
        "fund:379010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
        },
        "fund:340007": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340007.html"
        },
        "fund:519001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519001.html"
        },
        "fund:006769": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006769.html"
        },
        "fund:213001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
        },
        "fund:007280": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007280.html"
        },
        "fund:160723": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160723.html"
        },
        "fund:457001": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_457001.html"
        },
        "fund:501018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
        },
        "fund:539002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539002.html"
        },
        "fund:000934": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000934.html"
        },
        "fund:161129": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161129.html"
        },
        "fund:160221": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160221.html"
        },
        "fund:002891": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002891.html"
        },
        "fund:008253": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008253.html"
        },
        "fund:007817": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007817.html"
        },
        "fund:007431": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007431.html"
        },
        "fund:007300": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007300.html"
        },
        "fund:501060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501060.html"
        },
        "fund:004788": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004788.html"
        },
        "fund:519677": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
        },
        "fund:160517": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160517.html"
        },
        "fund:000368": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000368.html"
        },
        "fund:165312": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165312.html"
        },
        "fund:007466": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007466.html"
        },
        "fund:006809": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006809.html"
        },
        "fund:007751": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007751.html"
        },
        "fund:160620": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160620.html"
        },
        "fund:163116": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163116.html"
        },
        "fund:160626": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160626.html"
        },
        "fund:217019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217019.html"
        },
        "fund:320010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320010.html"
        },
        "fund:006909": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006909.html"
        },
        "fund:160137": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160137.html"
        },
        "fund:007474": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007474.html"
        },
        "fund:160806": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160806.html"
        },
        "fund:161725": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161725.html"
        },
        "fund:217016": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217016.html"
        },
        "fund:180003": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180003.html"
        },
        "fund:161604": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161604.html"
        },
        "fund:515050": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515050.html"
        },
        "fund:512190": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512190.html"
        },
        "fund:513880": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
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
        "fund:159909": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159909.html"
        },
        "fund:159967": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159967.html"
        },
        "fund:512090": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512090.html"
        },
        "fund:159973": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159973.html"
        },
        "fund:512600": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512600.html"
        },
        "fund:000047": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
        },
        "fund:110017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110017.html"
        },
        "fund:003092": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003092.html"
        },
        "fund:001257": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001257.html"
        },
        "fund:630009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630009.html"
        },
        "fund:002405": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002405.html"
        },
        "fund:360013": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360013.html"
        },
        "fund:003133": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
        },
        "fund:005121": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
        },
        "fund:519162": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519162.html"
        },
        "fund:000973": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000973.html"
        },
        "fund:217008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217008.html"
        },
        "fund:110027": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110027.html"
        },
        "fund:003401": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003401.html"
        },
        "fund:002459": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002459.html"
        },
        "fund:003504": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003504.html"
        },
        "fund:110035": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110035.html"
        },
        "fund:121012": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121012.html"
        },
        "fund:202107": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202107.html"
        },
        "fund:217022": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217022.html"
        },
        "fund:000014": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
        },
        "fund:000184": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000184.html"
        },
        "fund:470058": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470058.html"
        },
        "fund:000406": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000406.html"
        },
        "fund:320004": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320004.html"
        },
        "fund:000122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
        },
        "fund:165517": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165517.html"
        },
        "fund:420102": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420102.html"
        },
        "fund:485111": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485111.html"
        },
        "fund:163005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163005.html"
        },
        "fund:590009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590009.html"
        },
        "fund:161019": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161019.html"
        },
        "fund:485107": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
        },
        "fund:000189": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000189.html"
        },
        "fund:164703": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
        },
        "fund:165509": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165509.html"
        },
        "fund:530020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530020.html"
        },
        "fund:164208": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164208.html"
        },
        "fund:160618": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160618.html"
        },
        "fund:700005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700005.html"
        },
        "fund:161015": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161015.html"
        },
        "fund:750002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750002.html"
        },
        "fund:000107": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000107.html"
        },
        "fund:163811": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163811.html"
        },
        "fund:530008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530008.html"
        },
        "fund:001003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001003.html"
        },
        "fund:485105": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
        },
        "fund:450005": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450005.html"
        },
        "fund:675011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_675011.html"
        },
        "fund:162105": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162105.html"
        },
        "fund:519726": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519726.html"
        },
        "fund:161505": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161505.html"
        },
        "fund:513310": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
        },
        "fund:012920": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012920.html"
        },
        "fund:501226": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501226.html"
        },
        "fund:159516": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159516.html"
        },
        "fund:018000": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018000.html"
        },
        "fund:501225": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501225.html"
        },
        "fund:159695": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159695.html"
        },
        "fund:159511": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159511.html"
        },
        "fund:016668": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016668.html"
        },
        "fund:017828": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017828.html"
        },
        "fund:017490": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
        },
        "fund:014727": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014727.html"
        },
        "fund:017488": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017488.html"
        },
        "fund:015368": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015368.html"
        },
        "fund:009049": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
        },
        "fund:588110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588110.html"
        },
        "fund:016558": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
        },
        "fund:016664": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016664.html"
        },
        "fund:588020": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588020.html"
        },
        "fund:014854": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014854.html"
        },
        "fund:017794": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017794.html"
        },
        "fund:013840": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013840.html"
        },
        "fund:159665": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159665.html"
        },
        "fund:008326": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008326.html"
        },
        "fund:016485": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016485.html"
        },
        "fund:017573": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
        },
        "fund:014611": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014611.html"
        },
        "fund:014341": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014341.html"
        },
        "fund:017075": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
        },
        "fund:017644": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017644.html"
        },
        "fund:159667": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159667.html"
        },
        "fund:588260": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
        },
        "fund:017086": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017086.html"
        },
        "fund:016370": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016370.html"
        },
        "fund:588220": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588220.html"
        },
        "fund:159690": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159690.html"
        },
        "fund:159663": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159663.html"
        },
        "fund:009931": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009931.html"
        },
        "fund:009189": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009189.html"
        },
        "fund:013369": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013369.html"
        },
        "fund:159811": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159811.html"
        },
        "fund:588120": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588120.html"
        },
        "fund:588100": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588100.html"
        },
        "fund:007305": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
        },
        "fund:159532": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159532.html"
        },
        "fund:008980": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
        },
        "fund:009891": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009891.html"
        },
        "fund:016507": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016507.html"
        },
        "fund:009062": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009062.html"
        },
        "fund:501099": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
        },
        "fund:009644": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009644.html"
        },
        "fund:009008": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009008.html"
        },
        "fund:510300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510300.html"
        },
        "fund:510500": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
        },
        "fund:512100": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512100.html"
        },
        "fund:159338": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159338.html"
        },
        "fund:512010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
        },
        "fund:512170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
        },
        "fund:159992": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159992.html"
        },
        "fund:159928": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159928.html"
        },
        "fund:159996": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159996.html"
        },
        "fund:512690": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512690.html"
        },
        "fund:515230": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515230.html"
        },
        "fund:515070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515070.html"
        },
        "fund:159869": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159869.html"
        },
        "fund:515400": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515400.html"
        },
        "fund:515790": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515790.html"
        },
        "fund:159755": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159755.html"
        },
        "fund:516160": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516160.html"
        },
        "fund:512400": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512400.html"
        },
        "fund:516220": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516220.html"
        },
        "fund:515220": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515220.html"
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
        "fund:159787": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159787.html"
        },
        "fund:515150": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
        },
        "fund:512580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512580.html"
        },
        "fund:159611": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159611.html"
        },
        "fund:511010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_511010.html"
        },
        "fund:159593": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159593.html"
        },
        "fund:512070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
        },
        "fund:000071": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000071.html"
        },
        "fund:000614": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000614.html"
        },
        "fund:001092": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001092.html"
        },
        "fund:005613": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
        },
        "fund:008401": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008401.html"
        },
        "fund:009225": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009225.html"
        },
        "fund:009226": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009226.html"
        },
        "fund:012348": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012348.html"
        },
        "fund:012571": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012571.html"
        },
        "fund:012804": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012804.html"
        },
        "fund:012864": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012864.html"
        },
        "fund:012870": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012870.html"
        },
        "fund:012979": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012979.html"
        },
        "fund:013128": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013128.html"
        },
        "fund:013172": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013172.html"
        },
        "fund:013308": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013308.html"
        },
        "fund:013309": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013309.html"
        },
        "fund:013403": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013403.html"
        },
        "fund:014425": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014425.html"
        },
        "fund:014978": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014978.html"
        },
        "fund:014982": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014982.html"
        },
        "fund:015282": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015282.html"
        },
        "fund:015310": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015310.html"
        },
        "fund:015311": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
        },
        "fund:015546": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015546.html"
        },
        "fund:016057": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016057.html"
        },
        "fund:016278": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016278.html"
        },
        "fund:016970": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016970.html"
        },
        "fund:016971": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016971.html"
        },
        "fund:017093": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017093.html"
        },
        "fund:018044": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018044.html"
        },
        "fund:110031": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110031.html"
        },
        "fund:159100": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159100.html"
        },
        "fund:159303": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159303.html"
        },
        "fund:159329": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159329.html"
        },
        "fund:159502": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159502.html"
        },
        "fund:159557": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159557.html"
        },
        "fund:159607": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159607.html"
        },
        "fund:159615": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159615.html"
        },
        "fund:159688": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159688.html"
        },
        "fund:159740": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
        },
        "fund:159742": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159742.html"
        },
        "fund:159850": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159850.html"
        },
        "fund:159866": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159866.html"
        },
        "fund:160141": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160141.html"
        },
        "fund:160416": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160416.html"
        },
        "fund:160717": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160717.html"
        },
        "fund:161124": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161124.html"
        },
        "fund:161126": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161126.html"
        },
        "fund:161127": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161127.html"
        },
        "fund:161128": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161128.html"
        },
        "fund:161831": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161831.html"
        },
        "fund:162411": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162411.html"
        },
        "fund:164705": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164705.html"
        },
        "fund:164906": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164906.html"
        },
        "fund:513000": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513000.html"
        },
        "fund:513010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
        },
        "fund:513030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
        },
        "fund:513050": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513050.html"
        },
        "fund:513120": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513120.html"
        },
        "fund:513130": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513130.html"
        },
        "fund:513170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
        },
        "fund:513180": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513180.html"
        },
        "fund:513210": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
        },
        "fund:513260": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513260.html"
        },
        "fund:513350": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513350.html"
        },
        "fund:513360": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513360.html"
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
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
        },
        "fund:513730": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
        },
        "fund:520500": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520500.html"
        },
        "fund:520520": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
        },
        "fund:520580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520580.html"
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
        "fund:539003": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539003.html"
        },
        "fund:018064": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018064.html"
        },
        "fund:017641": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
        },
        "fund:007721": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
        },
        "fund:513500": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513500.html"
        },
        "fund:159655": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159655.html"
        },
        "fund:159612": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159612.html"
        },
        "fund:513650": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
        },
        "fund:160213": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160213.html"
        },
        "fund:270042": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270042.html"
        },
        "fund:000834": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
        },
        "fund:161130": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161130.html"
        },
        "fund:539001": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539001.html"
        },
        "fund:015299": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
        },
        "fund:016055": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
        },
        "fund:016532": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016532.html"
        },
        "fund:016452": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
        },
        "fund:018043": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018043.html"
        },
        "fund:017091": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017091.html"
        },
        "fund:017894": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
        },
        "fund:017436": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
        },
        "fund:513100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513100.html"
        },
        "fund:159941": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159941.html"
        },
        "fund:513300": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513300.html"
        },
        "fund:513390": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513390.html"
        },
        "fund:513110": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
        },
        "fund:159660": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159660.html"
        },
        "fund:159501": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159501.html"
        },
        "fund:159659": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159659.html"
        },
        "fund:159513": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159513.html"
        },
        "fund:159696": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159696.html"
        },
        "fund:159632": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159632.html"
        },
        "fund:513870": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513870.html"
        },
        "fund:159509": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159509.html"
        },
        "fund:513290": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
        },
        "fund:519981": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519981.html"
        },
        "fund:513850": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
        },
        "fund:159577": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159577.html"
        },
        "fund:002236": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002236.html"
        },
        "fund:006593": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006593.html"
        },
        "fund:003016": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003016.html"
        },
        "fund:005994": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
        },
        "fund:003986": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003986.html"
        },
        "fund:006048": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006048.html"
        },
        "fund:001050": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
        },
        "fund:007028": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007028.html"
        },
        "fund:004945": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004945.html"
        },
        "fund:006611": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
        },
        "fund:006214": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
        },
        "fund:002311": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002311.html"
        },
        "fund:006682": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006682.html"
        },
        "fund:161017": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161017.html"
        },
        "fund:001556": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001556.html"
        },
        "fund:162216": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162216.html"
        },
        "fund:000478": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
        },
        "fund:673100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673100.html"
        },
        "fund:000656": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000656.html"
        },
        "fund:001074": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001074.html"
        },
        "fund:003015": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003015.html"
        },
        "fund:166802": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166802.html"
        },
        "fund:007044": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
        },
        "fund:310318": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310318.html"
        },
        "fund:163407": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163407.html"
        },
        "fund:162213": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162213.html"
        },
        "fund:001015": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
        },
        "fund:000312": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000312.html"
        },
        "fund:007275": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
        },
        "fund:050002": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050002.html"
        },
        "fund:160807": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160807.html"
        },
        "fund:165310": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165310.html"
        },
        "fund:519116": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519116.html"
        },
        "fund:000311": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000311.html"
        },
        "fund:002310": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002310.html"
        },
        "fund:000512": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000512.html"
        },
        "fund:160706": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160706.html"
        },
        "fund:110030": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110030.html"
        },
        "fund:200002": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200002.html"
        },
        "fund:161121": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161121.html"
        },
        "fund:161723": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161723.html"
        },
        "fund:161029": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161029.html"
        },
        "fund:005788": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005788.html"
        },
        "fund:217027": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217027.html"
        },
        "fund:161039": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161039.html"
        },
        "fund:005313": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005313.html"
        },
        "fund:004194": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004194.html"
        },
        "fund:005561": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
        },
        "fund:161907": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161907.html"
        },
        "fund:100032": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100032.html"
        },
        "fund:213010": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213010.html"
        },
        "fund:519100": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519100.html"
        },
        "fund:163808": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163808.html"
        },
        "fund:410008": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
        },
        "fund:310398": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310398.html"
        },
        "fund:006248": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006248.html"
        },
        "fund:050021": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050021.html"
        },
        "fund:001879": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001879.html"
        },
        "fund:110026": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110026.html"
        },
        "fund:161613": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161613.html"
        },
        "fund:001420": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001420.html"
        },
        "fund:159977": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159977.html"
        },
        "fund:159957": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159957.html"
        },
        "fund:159971": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159971.html"
        },
        "fund:159958": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159958.html"
        },
        "fund:159964": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159964.html"
        },
        "fund:159961": {
          "error": "本次标的历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159961.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": null
        }
      },
      "navUpdated": 104,
      "navWarnings": {},
      "returnsUpdated": 966,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-27T21:10:03+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:004685": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004685.html"
          },
          "fund:005094": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005094.html"
          },
          "fund:000940": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000940.html"
          },
          "fund:002450": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002450.html"
          },
          "fund:001076": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001076.html"
          },
          "fund:161912": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161912.html"
          },
          "fund:000480": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000480.html"
          },
          "fund:000628": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000628.html"
          },
          "fund:001322": {
            "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001322.html"
          },
          "fund:007346": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007346.html"
          },
          "fund:001917": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001917.html"
          },
          "fund:720001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720001.html"
          },
          "fund:166301": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166301.html"
          },
          "fund:007343": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
          },
          "fund:004206": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
          },
          "fund:163415": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
          },
          "fund:001208": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001208.html"
          },
          "fund:005660": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005660.html"
          },
          "fund:002980": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002980.html"
          },
          "fund:166002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166002.html"
          },
          "fund:002833": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002833.html"
          },
          "fund:000534": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000534.html"
          },
          "fund:000242": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
          },
          "fund:004320": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004320.html"
          },
          "fund:260112": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260112.html"
          },
          "fund:003175": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003175.html"
          },
          "fund:630002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630002.html"
          },
          "fund:002770": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002770.html"
          },
          "fund:180031": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180031.html"
          },
          "fund:167002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_167002.html"
          },
          "fund:003822": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003822.html"
          },
          "fund:000742": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000742.html"
          },
          "fund:001170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001170.html"
          },
          "fund:000006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000006.html"
          },
          "fund:004475": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004475.html"
          },
          "fund:000598": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000598.html"
          },
          "fund:007449": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007449.html"
          },
          "fund:001959": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001959.html"
          },
          "fund:160613": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160613.html"
          },
          "fund:007490": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007490.html"
          },
          "fund:001072": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001072.html"
          },
          "fund:002095": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002095.html"
          },
          "fund:260111": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260111.html"
          },
          "fund:202213": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202213.html"
          },
          "fund:000418": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
          },
          "fund:003857": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003857.html"
          },
          "fund:519644": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519644.html"
          },
          "fund:501015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501015.html"
          },
          "fund:519181": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519181.html"
          },
          "fund:004814": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004814.html"
          },
          "fund:004616": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004616.html"
          },
          "fund:121010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121010.html"
          },
          "fund:005299": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005299.html"
          },
          "fund:003624": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003624.html"
          },
          "fund:162201": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162201.html"
          },
          "fund:519185": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
          },
          "fund:257070": {
            "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257070.html"
          },
          "fund:003293": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
          },
          "fund:004448": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004448.html"
          },
          "fund:002446": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002446.html"
          },
          "fund:004958": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004958.html"
          },
          "fund:000259": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000259.html"
          },
          "fund:270028": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270028.html"
          },
          "fund:004423": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004423.html"
          },
          "fund:519704": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519704.html"
          },
          "fund:240022": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240022.html"
          },
          "fund:310358": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310358.html"
          },
          "fund:004390": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
          },
          "fund:000020": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000020.html"
          },
          "fund:002281": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002281.html"
          },
          "fund:001117": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001117.html"
          },
          "fund:000165": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000165.html"
          },
          "fund:000663": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000663.html"
          },
          "fund:003961": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003961.html"
          },
          "fund:202023": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202023.html"
          },
          "fund:519688": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519688.html"
          },
          "fund:000828": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000828.html"
          },
          "fund:257020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_257020.html"
          },
          "fund:007639": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007639.html"
          },
          "fund:001985": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001985.html"
          },
          "fund:121006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121006.html"
          },
          "fund:487016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487016.html"
          },
          "fund:000577": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000577.html"
          },
          "fund:519712": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
          },
          "fund:673141": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673141.html"
          },
          "fund:164205": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164205.html"
          },
          "fund:000717": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000717.html"
          },
          "fund:001103": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001103.html"
          },
          "fund:002244": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002244.html"
          },
          "fund:519700": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519700.html"
          },
          "fund:000739": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000739.html"
          },
          "fund:161706": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161706.html"
          },
          "fund:004604": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004604.html"
          },
          "fund:001198": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001198.html"
          },
          "fund:202027": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202027.html"
          },
          "fund:001167": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001167.html"
          },
          "fund:004818": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004818.html"
          },
          "fund:163804": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
          },
          "fund:260117": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260117.html"
          },
          "fund:000805": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000805.html"
          },
          "fund:000462": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000462.html"
          },
          "fund:001070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001070.html"
          },
          "fund:110023": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110023.html"
          },
          "fund:501075": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
          },
          "fund:240011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
          },
          "fund:004138": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004138.html"
          },
          "fund:160603": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160603.html"
          },
          "fund:002597": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002597.html"
          },
          "fund:006879": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006879.html"
          },
          "fund:540010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540010.html"
          },
          "fund:001008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001008.html"
          },
          "fund:166005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166005.html"
          },
          "fund:002542": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002542.html"
          },
          "fund:519909": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
          },
          "fund:001990": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001990.html"
          },
          "fund:002560": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002560.html"
          },
          "fund:370027": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_370027.html"
          },
          "fund:952004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_952004.html"
          },
          "fund:004357": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004357.html"
          },
          "fund:519698": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519698.html"
          },
          "fund:002420": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
          },
          "fund:580009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
          },
          "fund:004707": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004707.html"
          },
          "fund:002482": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002482.html"
          },
          "fund:004640": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004640.html"
          },
          "fund:160324": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160324.html"
          },
          "fund:673060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673060.html"
          },
          "fund:003501": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003501.html"
          },
          "fund:161219": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161219.html"
          },
          "fund:005472": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005472.html"
          },
          "fund:001181": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001181.html"
          },
          "fund:005001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005001.html"
          },
          "fund:519995": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519995.html"
          },
          "fund:320005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320005.html"
          },
          "fund:000823": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000823.html"
          },
          "fund:001186": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001186.html"
          },
          "fund:005128": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005128.html"
          },
          "fund:007340": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007340.html"
          },
          "fund:450001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
          },
          "fund:000601": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
          },
          "fund:000082": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000082.html"
          },
          "fund:002772": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002772.html"
          },
          "fund:007460": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007460.html"
          },
          "fund:169104": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
          },
          "fund:217021": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217021.html"
          },
          "fund:519997": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519997.html"
          },
          "fund:160919": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160919.html"
          },
          "fund:006648": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006648.html"
          },
          "fund:005267": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005267.html"
          },
          "fund:000609": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000609.html"
          },
          "fund:163807": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163807.html"
          },
          "fund:001105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001105.html"
          },
          "fund:000573": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000573.html"
          },
          "fund:360016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360016.html"
          },
          "fund:002768": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002768.html"
          },
          "fund:003025": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003025.html"
          },
          "fund:002121": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002121.html"
          },
          "fund:450009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450009.html"
          },
          "fund:320015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320015.html"
          },
          "fund:002049": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002049.html"
          },
          "fund:002545": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002545.html"
          },
          "fund:004745": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004745.html"
          },
          "fund:000408": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000408.html"
          },
          "fund:004148": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004148.html"
          },
          "fund:007349": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007349.html"
          },
          "fund:004075": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004075.html"
          },
          "fund:501077": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
          },
          "fund:206009": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206009.html"
          },
          "fund:004641": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004641.html"
          },
          "fund:217013": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217013.html"
          },
          "fund:005268": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005268.html"
          },
          "fund:320001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320001.html"
          },
          "fund:001227": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001227.html"
          },
          "fund:001060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001060.html"
          },
          "fund:002537": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002537.html"
          },
          "fund:519198": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
          },
          "fund:005399": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005399.html"
          },
          "fund:519756": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519756.html"
          },
          "fund:005176": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005176.html"
          },
          "fund:460009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460009.html"
          },
          "fund:519029": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519029.html"
          },
          "fund:160106": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160106.html"
          },
          "fund:000219": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000219.html"
          },
          "fund:002801": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002801.html"
          },
          "fund:240004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240004.html"
          },
          "fund:000778": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000778.html"
          },
          "fund:161005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161005.html"
          },
          "fund:255010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_255010.html"
          },
          "fund:160605": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160605.html"
          },
          "fund:001974": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001974.html"
          },
          "fund:000592": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000592.html"
          },
          "fund:000136": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000136.html"
          },
          "fund:160610": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160610.html"
          },
          "fund:005090": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005090.html"
          },
          "fund:000173": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000173.html"
          },
          "fund:450010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450010.html"
          },
          "fund:112002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_112002.html"
          },
          "fund:206012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206012.html"
          },
          "fund:005635": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005635.html"
          },
          "fund:519033": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519033.html"
          },
          "fund:240017": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240017.html"
          },
          "fund:003882": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003882.html"
          },
          "fund:519908": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519908.html"
          },
          "fund:002340": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002340.html"
          },
          "fund:519672": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519672.html"
          },
          "fund:673010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673010.html"
          },
          "fund:001279": {
            "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001279.html"
          },
          "fund:001053": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001053.html"
          },
          "fund:004986": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004986.html"
          },
          "fund:005225": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005225.html"
          },
          "fund:163402": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163402.html"
          },
          "fund:000541": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000541.html"
          },
          "fund:160607": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160607.html"
          },
          "fund:001125": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001125.html"
          },
          "fund:540007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540007.html"
          },
          "fund:000751": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000751.html"
          },
          "fund:007271": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007271.html"
          },
          "fund:450004": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450004.html"
          },
          "fund:002124": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002124.html"
          },
          "fund:519019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519019.html"
          },
          "fund:162006": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162006.html"
          },
          "fund:377010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_377010.html"
          },
          "fund:519020": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519020.html"
          },
          "fund:002288": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002288.html"
          },
          "fund:002851": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002851.html"
          },
          "fund:210004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210004.html"
          },
          "fund:540006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_540006.html"
          },
          "fund:519017": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519017.html"
          },
          "fund:240005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240005.html"
          },
          "fund:005109": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005109.html"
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
          "fund:002210": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002210.html"
          },
          "fund:007119": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007119.html"
          },
          "fund:180012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
          },
          "fund:519120": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519120.html"
          },
          "fund:000021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000021.html"
          },
          "fund:180001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180001.html"
          },
          "fund:519069": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519069.html"
          },
          "fund:003291": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003291.html"
          },
          "fund:000595": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000595.html"
          },
          "fund:005630": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005630.html"
          },
          "fund:001156": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001156.html"
          },
          "fund:160627": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160627.html"
          },
          "fund:005009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005009.html"
          },
          "fund:001173": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001173.html"
          },
          "fund:260103": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260103.html"
          },
          "fund:360011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360011.html"
          },
          "fund:180010": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180010.html"
          },
          "fund:003516": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003516.html"
          },
          "fund:202011": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
          },
          "fund:487021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_487021.html"
          },
          "fund:166019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166019.html"
          },
          "fund:007470": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007470.html"
          },
          "fund:000061": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000061.html"
          },
          "fund:160127": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160127.html"
          },
          "fund:420001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420001.html"
          },
          "fund:240020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240020.html"
          },
          "fund:206002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206002.html"
          },
          "fund:410007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410007.html"
          },
          "fund:690001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_690001.html"
          },
          "fund:660003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660003.html"
          },
          "fund:004905": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004905.html"
          },
          "fund:000993": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000993.html"
          },
          "fund:373020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_373020.html"
          },
          "fund:530003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530003.html"
          },
          "fund:004848": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
          },
          "fund:000824": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000824.html"
          },
          "fund:530012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530012.html"
          },
          "fund:000727": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000727.html"
          },
          "fund:000584": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000584.html"
          },
          "fund:169101": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
          },
          "fund:519015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519015.html"
          },
          "fund:001163": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001163.html"
          },
          "fund:320016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320016.html"
          },
          "fund:005041": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005041.html"
          },
          "fund:162208": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162208.html"
          },
          "fund:519975": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
          },
          "fund:000612": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000612.html"
          },
          "fund:004394": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004394.html"
          },
          "fund:004119": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004119.html"
          },
          "fund:168601": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_168601.html"
          },
          "fund:501051": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501051.html"
          },
          "fund:288002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_288002.html"
          },
          "fund:450003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450003.html"
          },
          "fund:001933": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001933.html"
          },
          "fund:006796": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006796.html"
          },
          "fund:217001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217001.html"
          },
          "fund:163417": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163417.html"
          },
          "fund:000831": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000831.html"
          },
          "fund:000083": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000083.html"
          },
          "fund:590006": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590006.html"
          },
          "fund:169102": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169102.html"
          },
          "fund:001728": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001728.html"
          },
          "fund:000127": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000127.html"
          },
          "fund:630016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630016.html"
          },
          "fund:160918": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160918.html"
          },
          "fund:001215": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001215.html"
          },
          "fund:420003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420003.html"
          },
          "fund:320007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320007.html"
          },
          "fund:163810": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163810.html"
          },
          "fund:000532": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000532.html"
          },
          "fund:660005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660005.html"
          },
          "fund:007345": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007345.html"
          },
          "fund:378010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_378010.html"
          },
          "fund:410001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410001.html"
          },
          "fund:000535": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000535.html"
          },
          "fund:004698": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004698.html"
          },
          "fund:360012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360012.html"
          },
          "fund:000524": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000524.html"
          },
          "fund:660001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660001.html"
          },
          "fund:161729": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161729.html"
          },
          "fund:519670": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519670.html"
          },
          "fund:180018": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180018.html"
          },
          "fund:003069": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003069.html"
          },
          "fund:519150": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519150.html"
          },
          "fund:000849": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000849.html"
          },
          "fund:519018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
          },
          "fund:002620": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002620.html"
          },
          "fund:001171": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001171.html"
          },
          "fund:001009": {
            "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001009.html"
          },
          "fund:005544": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005544.html"
          },
          "fund:004812": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004812.html"
          },
          "fund:260108": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_260108.html"
          },
          "fund:660012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_660012.html"
          },
          "fund:002011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002011.html"
          },
          "fund:460005": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_460005.html"
          },
          "fund:110022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110022.html"
          },
          "fund:004263": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004263.html"
          },
          "fund:200001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
          },
          "fund:519025": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519025.html"
          },
          "fund:002168": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002168.html"
          },
          "fund:163110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163110.html"
          },
          "fund:229002": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_229002.html"
          },
          "fund:002300": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002300.html"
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
          "fund:519690": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519690.html"
          },
          "fund:000924": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000924.html"
          },
          "fund:000452": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000452.html"
          },
          "fund:233007": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_233007.html"
          },
          "fund:530001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530001.html"
          },
          "fund:003984": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003984.html"
          },
          "fund:379010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_379010.html"
          },
          "fund:340007": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_340007.html"
          },
          "fund:519001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519001.html"
          },
          "fund:006769": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006769.html"
          },
          "fund:213001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
          },
          "fund:007280": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007280.html"
          },
          "fund:160723": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160723.html"
          },
          "fund:457001": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_457001.html"
          },
          "fund:501018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
          },
          "fund:539002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539002.html"
          },
          "fund:000934": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000934.html"
          },
          "fund:161129": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161129.html"
          },
          "fund:160221": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160221.html"
          },
          "fund:002891": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002891.html"
          },
          "fund:008253": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008253.html"
          },
          "fund:007817": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007817.html"
          },
          "fund:007431": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007431.html"
          },
          "fund:007300": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007300.html"
          },
          "fund:501060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501060.html"
          },
          "fund:004788": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004788.html"
          },
          "fund:519677": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
          },
          "fund:160517": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160517.html"
          },
          "fund:000368": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000368.html"
          },
          "fund:165312": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165312.html"
          },
          "fund:007466": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007466.html"
          },
          "fund:006809": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006809.html"
          },
          "fund:007751": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007751.html"
          },
          "fund:160620": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160620.html"
          },
          "fund:163116": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163116.html"
          },
          "fund:160626": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160626.html"
          },
          "fund:217019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217019.html"
          },
          "fund:320010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320010.html"
          },
          "fund:006909": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006909.html"
          },
          "fund:160137": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160137.html"
          },
          "fund:007474": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007474.html"
          },
          "fund:160806": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160806.html"
          },
          "fund:161725": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161725.html"
          },
          "fund:217016": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217016.html"
          },
          "fund:180003": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180003.html"
          },
          "fund:161604": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161604.html"
          },
          "fund:515050": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515050.html"
          },
          "fund:512190": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512190.html"
          },
          "fund:513880": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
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
          "fund:159909": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159909.html"
          },
          "fund:159967": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159967.html"
          },
          "fund:512090": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512090.html"
          },
          "fund:159973": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159973.html"
          },
          "fund:512600": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512600.html"
          },
          "fund:000047": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000047.html"
          },
          "fund:110017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110017.html"
          },
          "fund:003092": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003092.html"
          },
          "fund:001257": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001257.html"
          },
          "fund:630009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_630009.html"
          },
          "fund:002405": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002405.html"
          },
          "fund:360013": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_360013.html"
          },
          "fund:003133": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
          },
          "fund:005121": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005121.html"
          },
          "fund:519162": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519162.html"
          },
          "fund:000973": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000973.html"
          },
          "fund:217008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217008.html"
          },
          "fund:110027": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110027.html"
          },
          "fund:003401": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003401.html"
          },
          "fund:002459": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002459.html"
          },
          "fund:003504": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003504.html"
          },
          "fund:110035": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110035.html"
          },
          "fund:121012": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_121012.html"
          },
          "fund:202107": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202107.html"
          },
          "fund:217022": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217022.html"
          },
          "fund:000014": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000014.html"
          },
          "fund:000184": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000184.html"
          },
          "fund:470058": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470058.html"
          },
          "fund:000406": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000406.html"
          },
          "fund:320004": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_320004.html"
          },
          "fund:000122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000122.html"
          },
          "fund:165517": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165517.html"
          },
          "fund:420102": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_420102.html"
          },
          "fund:485111": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485111.html"
          },
          "fund:163005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163005.html"
          },
          "fund:590009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_590009.html"
          },
          "fund:161019": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161019.html"
          },
          "fund:485107": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
          },
          "fund:000189": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000189.html"
          },
          "fund:164703": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
          },
          "fund:165509": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165509.html"
          },
          "fund:530020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530020.html"
          },
          "fund:164208": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164208.html"
          },
          "fund:160618": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160618.html"
          },
          "fund:700005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_700005.html"
          },
          "fund:161015": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161015.html"
          },
          "fund:750002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_750002.html"
          },
          "fund:000107": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000107.html"
          },
          "fund:163811": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163811.html"
          },
          "fund:530008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_530008.html"
          },
          "fund:001003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001003.html"
          },
          "fund:485105": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485105.html"
          },
          "fund:450005": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450005.html"
          },
          "fund:675011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_675011.html"
          },
          "fund:162105": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162105.html"
          },
          "fund:519726": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519726.html"
          },
          "fund:161505": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161505.html"
          },
          "fund:513310": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
          },
          "fund:012920": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012920.html"
          },
          "fund:501226": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501226.html"
          },
          "fund:159516": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159516.html"
          },
          "fund:018000": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018000.html"
          },
          "fund:501225": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501225.html"
          },
          "fund:159695": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159695.html"
          },
          "fund:159511": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159511.html"
          },
          "fund:016668": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016668.html"
          },
          "fund:017828": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017828.html"
          },
          "fund:017490": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017490.html"
          },
          "fund:014727": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014727.html"
          },
          "fund:017488": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017488.html"
          },
          "fund:015368": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015368.html"
          },
          "fund:009049": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
          },
          "fund:588110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588110.html"
          },
          "fund:016558": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
          },
          "fund:016664": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016664.html"
          },
          "fund:588020": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588020.html"
          },
          "fund:014854": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014854.html"
          },
          "fund:017794": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017794.html"
          },
          "fund:013840": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013840.html"
          },
          "fund:159665": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159665.html"
          },
          "fund:008326": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008326.html"
          },
          "fund:016485": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016485.html"
          },
          "fund:017573": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017573.html"
          },
          "fund:014611": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014611.html"
          },
          "fund:014341": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014341.html"
          },
          "fund:017075": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017075.html"
          },
          "fund:017644": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017644.html"
          },
          "fund:159667": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159667.html"
          },
          "fund:588260": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588260.html"
          },
          "fund:017086": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017086.html"
          },
          "fund:016370": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016370.html"
          },
          "fund:588220": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588220.html"
          },
          "fund:159690": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159690.html"
          },
          "fund:159663": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159663.html"
          },
          "fund:009931": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009931.html"
          },
          "fund:009189": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009189.html"
          },
          "fund:013369": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013369.html"
          },
          "fund:159811": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159811.html"
          },
          "fund:588120": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588120.html"
          },
          "fund:588100": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_588100.html"
          },
          "fund:007305": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
          },
          "fund:159532": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159532.html"
          },
          "fund:008980": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
          },
          "fund:009891": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009891.html"
          },
          "fund:016507": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016507.html"
          },
          "fund:009062": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009062.html"
          },
          "fund:501099": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
          },
          "fund:009644": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009644.html"
          },
          "fund:009008": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009008.html"
          },
          "fund:510300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510300.html"
          },
          "fund:510500": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510500.html"
          },
          "fund:512100": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512100.html"
          },
          "fund:159338": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159338.html"
          },
          "fund:512010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
          },
          "fund:512170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
          },
          "fund:159992": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159992.html"
          },
          "fund:159928": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159928.html"
          },
          "fund:159996": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159996.html"
          },
          "fund:512690": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512690.html"
          },
          "fund:515230": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515230.html"
          },
          "fund:515070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515070.html"
          },
          "fund:159869": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159869.html"
          },
          "fund:515400": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515400.html"
          },
          "fund:515790": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515790.html"
          },
          "fund:159755": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159755.html"
          },
          "fund:516160": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516160.html"
          },
          "fund:512400": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512400.html"
          },
          "fund:516220": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516220.html"
          },
          "fund:515220": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515220.html"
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
          "fund:159787": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159787.html"
          },
          "fund:515150": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
          },
          "fund:512580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512580.html"
          },
          "fund:159611": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159611.html"
          },
          "fund:511010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_511010.html"
          },
          "fund:159593": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159593.html"
          },
          "fund:512070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
          },
          "fund:000071": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000071.html"
          },
          "fund:000614": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000614.html"
          },
          "fund:001092": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001092.html"
          },
          "fund:005613": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005613.html"
          },
          "fund:008401": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008401.html"
          },
          "fund:009225": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009225.html"
          },
          "fund:009226": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009226.html"
          },
          "fund:012348": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012348.html"
          },
          "fund:012571": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012571.html"
          },
          "fund:012804": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012804.html"
          },
          "fund:012864": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012864.html"
          },
          "fund:012870": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012870.html"
          },
          "fund:012979": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012979.html"
          },
          "fund:013128": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013128.html"
          },
          "fund:013172": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013172.html"
          },
          "fund:013308": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013308.html"
          },
          "fund:013309": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013309.html"
          },
          "fund:013403": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_013403.html"
          },
          "fund:014425": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014425.html"
          },
          "fund:014978": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014978.html"
          },
          "fund:014982": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_014982.html"
          },
          "fund:015282": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015282.html"
          },
          "fund:015310": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015310.html"
          },
          "fund:015311": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015311.html"
          },
          "fund:015546": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015546.html"
          },
          "fund:016057": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016057.html"
          },
          "fund:016278": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016278.html"
          },
          "fund:016970": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016970.html"
          },
          "fund:016971": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016971.html"
          },
          "fund:017093": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017093.html"
          },
          "fund:018044": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018044.html"
          },
          "fund:110031": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110031.html"
          },
          "fund:159100": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159100.html"
          },
          "fund:159303": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159303.html"
          },
          "fund:159329": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159329.html"
          },
          "fund:159502": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159502.html"
          },
          "fund:159557": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159557.html"
          },
          "fund:159607": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159607.html"
          },
          "fund:159615": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159615.html"
          },
          "fund:159688": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159688.html"
          },
          "fund:159740": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
          },
          "fund:159742": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159742.html"
          },
          "fund:159850": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159850.html"
          },
          "fund:159866": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159866.html"
          },
          "fund:160141": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160141.html"
          },
          "fund:160416": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160416.html"
          },
          "fund:160717": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160717.html"
          },
          "fund:161124": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161124.html"
          },
          "fund:161126": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161126.html"
          },
          "fund:161127": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161127.html"
          },
          "fund:161128": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161128.html"
          },
          "fund:161831": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161831.html"
          },
          "fund:162411": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162411.html"
          },
          "fund:164705": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164705.html"
          },
          "fund:164906": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164906.html"
          },
          "fund:513000": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513000.html"
          },
          "fund:513010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513010.html"
          },
          "fund:513030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
          },
          "fund:513050": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513050.html"
          },
          "fund:513120": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513120.html"
          },
          "fund:513130": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513130.html"
          },
          "fund:513170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
          },
          "fund:513180": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513180.html"
          },
          "fund:513210": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513210.html"
          },
          "fund:513260": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513260.html"
          },
          "fund:513350": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513350.html"
          },
          "fund:513360": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513360.html"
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
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
          },
          "fund:513730": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
          },
          "fund:520500": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520500.html"
          },
          "fund:520520": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520520.html"
          },
          "fund:520580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_520580.html"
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
          "fund:539003": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539003.html"
          },
          "fund:018064": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018064.html"
          },
          "fund:017641": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017641.html"
          },
          "fund:007721": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
          },
          "fund:513500": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513500.html"
          },
          "fund:159655": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159655.html"
          },
          "fund:159612": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159612.html"
          },
          "fund:513650": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513650.html"
          },
          "fund:160213": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160213.html"
          },
          "fund:270042": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_270042.html"
          },
          "fund:000834": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000834.html"
          },
          "fund:161130": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161130.html"
          },
          "fund:539001": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_539001.html"
          },
          "fund:015299": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_015299.html"
          },
          "fund:016055": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016055.html"
          },
          "fund:016532": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016532.html"
          },
          "fund:016452": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016452.html"
          },
          "fund:018043": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018043.html"
          },
          "fund:017091": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017091.html"
          },
          "fund:017894": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017894.html"
          },
          "fund:017436": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_017436.html"
          },
          "fund:513100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513100.html"
          },
          "fund:159941": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159941.html"
          },
          "fund:513300": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513300.html"
          },
          "fund:513390": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513390.html"
          },
          "fund:513110": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
          },
          "fund:159660": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159660.html"
          },
          "fund:159501": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159501.html"
          },
          "fund:159659": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159659.html"
          },
          "fund:159513": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159513.html"
          },
          "fund:159696": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159696.html"
          },
          "fund:159632": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159632.html"
          },
          "fund:513870": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513870.html"
          },
          "fund:159509": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159509.html"
          },
          "fund:513290": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513290.html"
          },
          "fund:519981": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519981.html"
          },
          "fund:513850": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
          },
          "fund:159577": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159577.html"
          },
          "fund:002236": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002236.html"
          },
          "fund:006593": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006593.html"
          },
          "fund:003016": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003016.html"
          },
          "fund:005994": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005994.html"
          },
          "fund:003986": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003986.html"
          },
          "fund:006048": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006048.html"
          },
          "fund:001050": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001050.html"
          },
          "fund:007028": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007028.html"
          },
          "fund:004945": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004945.html"
          },
          "fund:006611": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
          },
          "fund:006214": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006214.html"
          },
          "fund:002311": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002311.html"
          },
          "fund:006682": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006682.html"
          },
          "fund:161017": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161017.html"
          },
          "fund:001556": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001556.html"
          },
          "fund:162216": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162216.html"
          },
          "fund:000478": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000478.html"
          },
          "fund:673100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_673100.html"
          },
          "fund:000656": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000656.html"
          },
          "fund:001074": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001074.html"
          },
          "fund:003015": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003015.html"
          },
          "fund:166802": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166802.html"
          },
          "fund:007044": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
          },
          "fund:310318": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310318.html"
          },
          "fund:163407": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163407.html"
          },
          "fund:162213": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162213.html"
          },
          "fund:001015": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001015.html"
          },
          "fund:000312": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000312.html"
          },
          "fund:007275": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
          },
          "fund:050002": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050002.html"
          },
          "fund:160807": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160807.html"
          },
          "fund:165310": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165310.html"
          },
          "fund:519116": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519116.html"
          },
          "fund:000311": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000311.html"
          },
          "fund:002310": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002310.html"
          },
          "fund:000512": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000512.html"
          },
          "fund:160706": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160706.html"
          },
          "fund:110030": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110030.html"
          },
          "fund:200002": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200002.html"
          },
          "fund:161121": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161121.html"
          },
          "fund:161723": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161723.html"
          },
          "fund:161029": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161029.html"
          },
          "fund:005788": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005788.html"
          },
          "fund:217027": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217027.html"
          },
          "fund:161039": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161039.html"
          },
          "fund:005313": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005313.html"
          },
          "fund:004194": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004194.html"
          },
          "fund:005561": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005561.html"
          },
          "fund:161907": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161907.html"
          },
          "fund:100032": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_100032.html"
          },
          "fund:213010": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213010.html"
          },
          "fund:519100": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519100.html"
          },
          "fund:163808": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163808.html"
          },
          "fund:410008": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_410008.html"
          },
          "fund:310398": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_310398.html"
          },
          "fund:006248": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006248.html"
          },
          "fund:050021": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_050021.html"
          },
          "fund:001879": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001879.html"
          },
          "fund:110026": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110026.html"
          },
          "fund:161613": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161613.html"
          },
          "fund:001420": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001420.html"
          },
          "fund:159977": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159977.html"
          },
          "fund:159957": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159957.html"
          },
          "fund:159971": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159971.html"
          },
          "fund:159958": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159958.html"
          },
          "fund:159964": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159964.html"
          },
          "fund:159961": {
            "error": "本次标的历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159961.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": null
          }
        },
        "navUpdated": 104,
        "navWarnings": {},
        "returnsUpdated": 966,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:06:33+00:00",
      "asOf": "2026-12-24",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 28.03
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:06:33+00:00",
        "asOf": "2026-12-24",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 28.03
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:09+00:00",
      "exitCode": 0,
      "seconds": 0.15,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:09+00:00",
        "exitCode": 0,
        "seconds": 0.15,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:12+00:00",
      "exitCode": 0,
      "seconds": 2.97,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:12+00:00",
        "exitCode": 0,
        "seconds": 2.97,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:11+00:00",
      "exitCode": 0,
      "seconds": 2.02,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:11+00:00",
        "exitCode": 0,
        "seconds": 2.02,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:20+00:00",
      "exitCode": 0,
      "seconds": 2.59,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:20+00:00",
        "exitCode": 0,
        "seconds": 2.59,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:12+00:00",
      "exitCode": 0,
      "seconds": 3.29,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:12+00:00",
        "exitCode": 0,
        "seconds": 3.29,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:15+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 6.4
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:15+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 6.4
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-27T21:06:04+00:00",
      "mode": "online",
      "records": 397,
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
        "attemptedAt": "2026-12-27T21:06:04+00:00",
        "mode": "online",
        "records": 397,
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
      "attemptedAt": "2026-12-27T21:10:05+00:00",
      "exitCode": 0,
      "seconds": 2.29,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:05+00:00",
        "exitCode": 0,
        "seconds": 2.29,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:03+00:00",
      "exitCode": 0,
      "seconds": 48.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:03+00:00",
        "exitCode": 0,
        "seconds": 48.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:18+00:00",
      "exitCode": 0,
      "seconds": 8.51,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:18+00:00",
        "exitCode": 0,
        "seconds": 8.51,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:10+00:00",
      "exitCode": 0,
      "seconds": 0.84,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:10+00:00",
        "exitCode": 0,
        "seconds": 0.84,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:21+00:00",
      "exitCode": 0,
      "seconds": 1.28,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:21+00:00",
        "exitCode": 0,
        "seconds": 1.28,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:10+00:00",
      "exitCode": 0,
      "seconds": 0.63,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:10+00:00",
        "exitCode": 0,
        "seconds": 0.63,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-27T21:10:22+00:00"
};
