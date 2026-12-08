import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts import build_portfolio_data as portfolio


class HistoryFreshnessTests(unittest.TestCase):
    def test_online_etf_refresh_does_not_accept_an_old_cache_as_current(self):
        with tempfile.TemporaryDirectory() as temporary:
            path = Path(temporary) / 'spy.json'
            path.write_text(json.dumps({'symbol': 'SPY', 'currency': 'USD', 'source': 'fixture'}))
            old = {'2026-10-23': 1, '2026-10-26': 2}
            new = {**old, '2026-10-28': 2.1}
            with patch.object(portfolio, 'END', '2026-10-28'), \
                    patch.object(portfolio.strategy_backtest, 'cache_path', return_value=str(path)), \
                    patch.object(portfolio.strategy_backtest, 'load_history', side_effect=[old, new]) as load:
                self.assertEqual(portfolio.overseas_history('SPY', refresh=True)[0][-1][0], '2026-10-28')
            self.assertEqual(load.call_args.kwargs, {'refresh': True, 'offline': False})
            with patch.object(portfolio.strategy_backtest, 'cache_path', return_value=str(path)), \
                    patch.object(portfolio.strategy_backtest, 'load_history', return_value=old) as load:
                portfolio.overseas_history('SPY', offline=True, refresh=True)
            self.assertEqual(load.call_count, 1)


if __name__ == '__main__':
    unittest.main()
