"""Shared date-regression rule for published US stock rows."""

OVERSEAS_DATED_FIELDS = ('priceAsOf', 'returnAsOf', 'riskAsOf', 'valuationAsOf', 'fundamentalsAsOf')


def refined_report_end(previous, row):
    """Same fiscal quarter, provider month-end replaced by the issuer's exact end.

    A provider lists an early quarter at month end (2026-10-31); the filing
    then gives the real fiscal end (2026-10-25). That is not a regression.
    """
    old, new = previous.get('financials') or {}, row.get('financials') or {}
    return (bool(old.get('period')) and old.get('period') == new.get('period')
            and old.get('dateBasis') == 'provider_month_end'
            and str(new.get('reportDate', ''))[:7] == str(old.get('reportDate', ''))[:7])


def date_regressions(previous, row, fields=OVERSEAS_DATED_FIELDS):
    """Return (field, old, new) for every dated field that moved backwards."""
    found = []
    for field in fields:
        if field == 'fundamentalsAsOf' and refined_report_end(previous, row):
            continue
        old_day, new_day = previous.get(field), row.get(field)
        if old_day and (not new_day or str(new_day)[:10] < str(old_day)[:10]):
            found.append((field, old_day, new_day))
    return found
