import unittest

from expense import (
    total_expenses,
    remaining_budget,
    average_expense,
)


class TestExpenseCalculator(unittest.TestCase):

    def test_total_expenses(self):
        self.assertEqual(total_expenses([100, 200, 300]), 600)

    def test_remaining_budget(self):
        self.assertEqual(remaining_budget(1000, [100, 200]), 700)

    def test_average_expense(self):
        self.assertEqual(average_expense([100, 200, 300]), 200)

    def test_R1_empty_expenses(self):
        self.assertEqual(average_expense([]), 0)

    def test_R2_negative_expenses(self):
        with self.assertRaises(ValueError):
            remaining_budget(1000, [-500])

if __name__ == "__main__":
    unittest.main()