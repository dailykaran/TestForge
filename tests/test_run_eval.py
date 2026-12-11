import unittest

from eval.run_eval import all_requested_metrics_passed


class AllRequestedMetricsPassedTests(unittest.TestCase):
    def test_returns_true_when_every_requested_metric_passes(self):
        results = [
            {"metric": "clarity", "score": 0.9, "passed": True},
            {"metric": "format", "score": 0.8, "passed": True},
        ]

        self.assertTrue(all_requested_metrics_passed(results, 2))

    def test_returns_false_when_a_metric_errors_or_is_skipped(self):
        for unavailable in (
            {"metric": "clarity", "error": "judge failed"},
            {"metric": "clarity", "skipped": "missing context"},
        ):
            with self.subTest(unavailable=unavailable):
                results = [
                    {"metric": "format", "score": 0.8, "passed": True},
                    unavailable,
                ]

                self.assertFalse(all_requested_metrics_passed(results, 2))

    def test_returns_false_when_any_scored_metric_fails(self):
        results = [
            {"metric": "clarity", "score": 0.9, "passed": True},
            {"metric": "format", "score": 0.2, "passed": False},
        ]

        self.assertFalse(all_requested_metrics_passed(results, 2))


if __name__ == "__main__":
    unittest.main()
