import sys
import unittest
import subprocess
from pathlib import Path

sys.path.insert(
    0, str(Path(__file__).resolve().parents[1] / "code")
)

from inventory import INVENTORY
from logic import check_stock


class TestInventory(unittest.TestCase):

    def setUp(self):
        self.inventory = INVENTORY.copy()

    def test_T1_normal_available(self):
        self.assertEqual(
            check_stock("P001", 3, self.inventory),
            "AVAILABLE"
        )

    def test_T2_normal_insufficient(self):
        self.assertEqual(
            check_stock("P001", 11, self.inventory),
            "INSUFFICIENT_STOCK"
        )

    def test_T3_boundary_exact_stock(self):
        self.assertEqual(
            check_stock("P001", 10, self.inventory),
            "AVAILABLE"
        )

    def test_T4_boundary_zero_stock(self):
        self.assertEqual(
            check_stock("P004", 1, self.inventory),
            "INSUFFICIENT_STOCK"
        )

    def test_T5_invalid_quantity(self):
        self.assertEqual(
            check_stock("P001", 0, self.inventory),
            "INVALID_INPUT"
        )

    def test_T6_repeated_request(self):
        self.assertEqual(
            check_stock("P002", 5, self.inventory),
            "AVAILABLE"
        )
        self.assertEqual(
            check_stock("P002", 5, self.inventory),
            "AVAILABLE"
        )
        self.assertEqual(self.inventory["P002"], 25)

    def test_T7_unknown_product(self):
        self.assertEqual(
            check_stock("P999", 2, self.inventory),
            "PRODUCT_NOT_FOUND"
        )

    def test_T8_corrupted_stock(self):
        self.inventory["P001"] = -1
        self.assertEqual(
            check_stock("P001", 3, self.inventory),
            "SYSTEM_ERROR"
        )

    def test_R1_missing_inventory(self):
        self.assertEqual(
            check_stock("P001", 3, None),
            "SYSTEM_ERROR"
        )

    def test_R2_closed_input(self):
        main_path = (
            Path(__file__).resolve().parents[1]
            / "code"
            / "main.py"
        )

        result = subprocess.run(
            [sys.executable, str(main_path)],
            input="",
            capture_output=True,
            text=True,
            timeout=5
        )

        self.assertEqual(result.returncode, 0)
        self.assertIn("Result: SYSTEM_ERROR", result.stdout)
        self.assertNotIn("Traceback", result.stderr)
if __name__ == "__main__":
    unittest.main(verbosity=2)