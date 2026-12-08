import io
import unittest
from unittest.mock import call, patch
from urllib.error import URLError

import indices


class IndexSourceRecoveryTests(unittest.TestCase):
    def test_connection_resets_recover_with_bounded_backoff(self):
        replies = [URLError('connection reset'), URLError('connection reset'), io.BytesIO(b'{"code":200}')]
        with patch.object(indices.urllib.request, 'urlopen', side_effect=replies) as fetch, \
                patch.object(indices.time, 'sleep') as sleep:
            self.assertEqual(indices.request_json(indices.CSI, timeout=15), {'code': 200})
        self.assertEqual(fetch.call_count, 3)
        self.assertEqual(sleep.call_args_list, [call(1), call(3)])
        self.assertTrue(all(c.kwargs['timeout'] == 15 for c in fetch.call_args_list))

    def test_exhausted_requests_still_fail_instead_of_claiming_fresh_data(self):
        with patch.object(indices.urllib.request, 'urlopen', side_effect=URLError('connection reset')) as fetch, \
                patch.object(indices.time, 'sleep') as sleep:
            with self.assertRaisesRegex(RuntimeError, 'connection reset'):
                indices.request_json(indices.CSI)
        self.assertEqual(fetch.call_count, 4)
        self.assertEqual(sleep.call_args_list, [call(1), call(3), call(7)])


if __name__ == '__main__':
    unittest.main()
