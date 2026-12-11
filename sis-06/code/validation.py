import re


def validate_input(product_id, quantity):
    if not isinstance(product_id, str):
        return False

    if not re.fullmatch(r"P[0-9]{3}", product_id):
        return False

    if type(quantity) is not int:
        return False

    if not 1 <= quantity <= 100:
        return False

    return True
