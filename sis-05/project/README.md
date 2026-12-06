# Expense Calculator

A simple Python application for calculating total expenses, remaining budget and average expenses using fictional financial data.

## Requirements

Python 3. No external dependencies are required.

## Project structure

- `expense.py` — calculation functions and application entry point.
- `test_expense.py` — automated unit and regression tests.
- `AGENTS.md` — coding agent instructions and restrictions.

## Run the application

From the project directory:

```bash
python3 -B expense.py
```

## Run tests

```bash
python3 -B -m unittest -v
```

## Business rules

- Expenses must be non-negative.
- Negative expenses raise ValueError.
- The average of an empty expense list returns zero.
- Remaining budget equals the initial budget minus total expenses.

## Limitations

- The application uses hardcoded sample data.
- No dedicated linter or type checker is configured.
- No third-party dependencies, database or external services are used.

## Release status

CONDITIONAL — suitable for educational use with human review. Autonomous background-agent execution and production deployment are not approved.