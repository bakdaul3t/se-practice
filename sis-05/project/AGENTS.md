# Agent Instructions

## Purpose

Expense Calculator is a small Python application that calculates total expenses, remaining budget, and average expenses using fictional financial data.

## Architecture

- `expense.py` — calculation functions and command-line entry point.
- `test_expense.py` — unit tests using Python unittest.
- `AGENTS.md` — instructions for coding agents.

## Setup

- Use Python 3.
- Work from the `sis-05/project/` directory.
- No external dependencies are required.

## Safe Commands

Run the application:

```bash
python3 -B expense.py
```

Run unit tests:

```bash
python3 -B -m unittest -v
```

Check Python syntax:

```bash
python3 -B -c "import ast; from pathlib import Path; [ast.parse(p.read_text()) for p in Path('.').glob('*.py')]; print('Syntax check passed')"
```

No dedicated linter or build system is configured.

## Coding Conventions

- Follow PEP 8.
- Use snake_case for function and variable names.
- Keep functions small and readable.
- Avoid unnecessary dependencies and complexity.
- Preserve existing calculation behaviour.
- Use fictional data only.

## Test Expectations

- All existing unit tests must pass.
- Add regression tests for confirmed bugs.
- Run regression tests before implementing fixes.
- Review changes before committing.
- Report actual test results, including failures.

## Forbidden Actions

- Never commit secrets, credentials, or personal data.
- Never deploy to production.
- Never execute destructive commands.
- Never change dependencies without human review and approval.