from inventory import INVENTORY
from logic import check_stock


def main():
    print("=== Inventory Stock Checker ===")
    print("P001 - Notebook")
    print("P002 - Pen")
    print("P003 - Backpack")
    print("P004 - Pencil")
    print()

    try:
        product_id = input("Enter product ID: ")
        raw_quantity = input("Enter quantity: ")
    except (EOFError, KeyboardInterrupt):
        print("\nResult: SYSTEM_ERROR")
        return

    try:
        quantity = int(raw_quantity)
    except ValueError:
        print("Result: INVALID_INPUT")
        return

    result = check_stock(product_id, quantity, INVENTORY)

    print(f"Result: {result}")


if __name__ == "__main__":
    main()