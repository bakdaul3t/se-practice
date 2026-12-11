import subprocess
import sys
from pathlib import Path


MAIN = Path(__file__).resolve().parents[1] / "code" / "main.py"

CASES = [
    ("SQL injection string", "' OR 1=1 --", "3"),
    ("XSS string", "<script>alert(1)</script>", "3"),
    ("Shell metacharacters", "P001; echo TEST", "3"),
    ("Path traversal string", "../../etc/passwd", "3"),
    ("Oversized quantity", "P001", "999999999"),
    ("Negative quantity", "P001", "-5"),
    ("Non-numeric quantity", "P001", "abc"),
    ("Empty product ID", "", "3"),
    ("Long product ID", "A" * 10000, "3"),
]

passed = 0

for name, product_id, quantity in CASES:
    result = subprocess.run(
        [sys.executable, str(MAIN)],
        input=f"{product_id}\n{quantity}\n",
        capture_output=True,
        text=True,
        timeout=5
    )

    success = (
        result.returncode == 0
        and "Result: INVALID_INPUT" in result.stdout
        and not result.stderr
    )

    if success:
        passed += 1

    print(f"{name}: {'PASS' if success else 'FAIL'}")
    print(f"  Output: {result.stdout.strip().splitlines()[-1:]}")
    print(f"  Exit code: {result.returncode}")
    print(f"  Errors: {result.stderr or 'None'}")

print(f"\nSecurity checks: {passed}/{len(CASES)} PASS")

sys.exit(0 if passed == len(CASES) else 1)