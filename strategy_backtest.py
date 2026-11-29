#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Yahoo 含分红复权日线：共享读取与缓存
====================================

指数、基准、组合、美股和事件研究都通过本模块读取 Yahoo chart 的 indicators.adjclose，
缓存在 .tmp-strategy/。文件名沿用旧名，因为这些阶段都按此名导入；原“投入策略”页的
ETF 回测与年费情景已于 2026-11-29 随页面删除。

口径：
  1) 只接受显式 adjusted close 字段，拒绝含糊的第三方 close。
  2) 日线按交易所当地日期归属；未收盘的当日报价和收盘后的实时报价不进入历史。
  3) 美元兑人民币按伦敦午夜日线，末日的临时报价剔除。
"""
import json
import math
import os
import urllib.request
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE_DIR = os.path.join(HERE, '.tmp-strategy')
API_URL = 'https://query1.finance.yahoo.com/v8/finance/chart/'

# These caches must reach back to each ETF's early history; a shorter cache is refetched online.
EARLY_CACHE_DEADLINE = {'SPY': '1993-12-31', 'QQQ': '1999-12-31', 'SOXX': '2001-12-31'}
END_DATE = (datetime.now() - timedelta(days=1)).strftime('%Y-%m-%d')
# Older US-ETF and index caches (v2) remain readable offline; FX v2 is excluded below.
LEGACY_V2_SYMBOLS = frozenset({'SPY', 'SSO', 'UPRO', 'QQQ', 'QLD', 'TQQQ', 'SOXX', 'USD', 'SOXL',
                               '^GSPC', '^IXIC', '^NDX'})


def cache_path(symbol):
    return os.path.join(CACHE_DIR, '%s-adjusted-v3.json' % symbol.lower())


def normalize_chart(node, symbol, source_url, max_day=None, observed_at=None):
    """A daily bar belongs to the exchange's civil date, not necessarily its UTC date."""
    metadata = node.get('meta', {}) if node else {}
    if metadata.get('symbol', '').upper() != symbol.upper():
        raise ValueError('标的标识不匹配')
    if symbol == 'CNY=X' and metadata.get('currency') != 'CNY':
        raise ValueError('美元兑人民币日线的报价币种不匹配')
    zone_name = metadata.get('exchangeTimezoneName')
    if not zone_name:
        raise ValueError('缺少交易时区，不能确定日线日期')
    local_zone = ZoneInfo(zone_name)
    timestamps = node.get('timestamp') or []
    adjusted = (node.get('indicators', {}).get('adjclose') or [{}])[0].get('adjclose') or []
    if len(timestamps) != len(adjusted) or not adjusted:
        raise ValueError('缺少显式 adjusted close 字段；不接受普通 close 替代')
    checked = observed_at or datetime.now(timezone.utc)
    today_local = checked.astimezone(local_zone).date().isoformat()
    regular = (metadata.get('currentTradingPeriod') or {}).get('regular') or {}
    close_time = regular.get('end')
    close_day = datetime.fromtimestamp(close_time, local_zone).date().isoformat() if isinstance(close_time, (int, float)) else None
    observations, missing = [], []
    for stamp, value in zip(timestamps, adjusted):
        local = datetime.fromtimestamp(stamp, local_zone)
        day = local.strftime('%Y-%m-%d')
        # Yahoo can append a live quote even when period2 asks for yesterday.
        if max_day and day > max_day:
            continue
        if symbol != 'CNY=X' and (day > today_local or day == today_local and
                (close_day != day or checked.timestamp() < close_time)):
            missing.append({'date': day, 'timestamp': stamp, 'reason': 'unclosed_exchange_session'})
            continue
        if symbol != 'CNY=X' and day == today_local and close_day == day and stamp > close_time:
            missing.append({'date': day, 'timestamp': stamp, 'reason': 'post_session_live_quote'})
            continue
        observations.append((day, stamp, value, local))
    if symbol == 'CNY=X' and observations:
        trailing = max(item[0] for item in observations)
        # The FX daily series uses London midnight. A later timestamp on the
        # trailing day is an unfinished quote, not a second daily close.
        if any(day == trailing and (local.hour, local.minute, local.second) != (0, 0, 0)
               for day, _stamp, _value, local in observations):
            missing.extend({'date': day, 'timestamp': stamp, 'reason': 'provisional_trailing_fx_quote'}
                           for day, stamp, _value, _local in observations if day == trailing)
            observations = [item for item in observations if item[0] != trailing]
    rows, dates = [], set()
    for day, stamp, value, _local in observations:
        if day in dates:
            raise ValueError('源日线在当地日期重复：' + day)
        dates.add(day)
        if value is None or not math.isfinite(float(value)) or float(value) <= 0:
            missing.append({'date': day, 'timestamp': stamp, 'reason': 'provider_null_or_invalid'})
            continue
        rows.append({'date': day, 'adjustedClose': value, 'timestamp': stamp})
    return {'schemaVersion': 3, 'symbol': symbol, 'basis': 'yahoo_adjusted_close',
            'source': source_url, 'exchangeTimezoneName': zone_name,
            'dateConvention': 'exchange_local_date', 'currency': metadata.get('currency'),
            'closedSessionsOnly': symbol != 'CNY=X',
            'fetchedAt': checked.isoformat(), 'data': rows,
            'missingObservations': missing}


def load_history(symbol, refresh=False, offline=False):
    path = cache_path(symbol)
    # Existing US-ETF snapshots remain usable offline; FX v2 is expressly excluded
    # because London summer-midnight bars were assigned to the preceding UTC date.
    legacy = os.path.join(CACHE_DIR, '%s-adjusted-v2.json' % symbol.lower())
    if not os.path.exists(path) and symbol in LEGACY_V2_SYMBOLS and (offline or not refresh) and os.path.exists(legacy):
        path = legacy
    if os.path.exists(path) and (offline or not refresh):
        with open(path, encoding='utf-8') as fh:
            data = json.load(fh)
        if data.get('basis') != 'yahoo_adjusted_close' or data.get('symbol') != symbol:
            raise RuntimeError('缓存未通过标的/复权口径验证：' + symbol)
        if not offline and symbol != 'CNY=X' and not data.get('closedSessionsOnly'):
            return load_history(symbol, refresh=True, offline=False)
        if symbol.endswith('=X') and (data.get('schemaVersion', 0) < 3 or data.get('dateConvention') != 'exchange_local_date'):
            raise RuntimeError('旧外汇缓存没有交易时区证明，必须重新获取原始时间戳')
        if symbol in EARLY_CACHE_DEADLINE and (not data.get('data') or data['data'][0]['date'] > EARLY_CACHE_DEADLINE[symbol]):
            if offline:
                raise RuntimeError('%s 缓存缺少早期行情；联网运行时会重新获取完整历史' % symbol)
            return load_history(symbol, refresh=True, offline=False)
    else:
        if offline:
            raise RuntimeError('缺少经口径校验的缓存：' + symbol)
        start = int(datetime(1990, 1, 1, tzinfo=timezone.utc).timestamp())
        end = int((datetime.strptime(END_DATE, '%Y-%m-%d').replace(tzinfo=timezone.utc) + timedelta(days=1)).timestamp())
        url = API_URL + symbol + '?period1=%d&period2=%d&interval=1d&events=div%%2Csplits' % (start, end)
        last = None
        for attempt in range(2):
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req, timeout=15) as response:
                    payload = json.load(response)
                node = (payload.get('chart', {}).get('result') or [None])[0]
                data = normalize_chart(node, symbol, url, max_day=END_DATE)
                if len(data['data']) < 250:
                    raise ValueError('历史数据不足一年')
                os.makedirs(CACHE_DIR, exist_ok=True)
                temporary = path + '.tmp'
                with open(temporary, 'w', encoding='utf-8') as fh:
                    json.dump(data, fh, ensure_ascii=False, allow_nan=False)
                os.replace(temporary, path)
                break
            except Exception as exc:
                last = exc
        else:
            raise RuntimeError('%s 复权历史获取失败：%s' % (symbol, last))
    out = {}
    for row in data.get('data') or []:
        date, close = row.get('date'), row.get('adjustedClose')
        if date and close is not None and math.isfinite(float(close)) and float(close) > 0:
            out[date] = float(close)
    return out
