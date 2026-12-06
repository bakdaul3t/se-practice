def total_expenses(expenses):
    if any(expense < 0 for expense in expenses):
        raise ValueError("Expenses cannot be negative")
    return sum(expenses)


def remaining_budget(budget, expenses):
    return budget - total_expenses(expenses)


def average_expense(expenses):
    if not expenses:
        return 0
    return total_expenses(expenses) / len(expenses)


def main():
    budget = 100000
    expenses = [15000, 8000, 12000]

    print("Expense Calculator")
    print(f"Budget: {budget} KZT")
    print(f"Total expenses: {total_expenses(expenses)} KZT")
    print(f"Remaining budget: {remaining_budget(budget, expenses)} KZT")
    print(f"Average expense: {average_expense(expenses):.2f} KZT")


if __name__ == "__main__":
    main()