from collections.abc import Mapping

from validation import validate_input


def check_stock(product_id, quantity, inventory):
    if not validate_input(product_id, quantity):
        return "INVALID_INPUT"

    if not isinstance(inventory, Mapping):
        return "SYSTEM_ERROR"

    if product_id not in inventory:
        return "PRODUCT_NOT_FOUND"

    stock = inventory[product_id]

    if type(stock) is not int or stock < 0:
        return "SYSTEM_ERROR"

    if stock >= quantity:
        return "AVAILABLE"

    return "INSUFFICIENT_STOCK"