# Bug Fix Validation Report

## Bug 1 – bug1_fixed.py

- **Input:** `5, 10`
- **Expected Output:** `Sum: 15`
- **Actual Output:** `Sum: 15`
- **Status:** PASS
- **Fix Confirmation:** Corrected input conversion and added numeric input validation.

## Bug 2 – bug2_fixed.py

- **Input:** `80, 90, 70`
- **Expected Output:** `Total: 240, Average: 80, Result: Pass`
- **Actual Output:** `Total: 240, Average: 80.0, Result: Pass`
- **Status:** PASS
- **Fix Confirmation:** Corrected the average calculation and added the proper pass/fail condition.

## Bug 3 – bug3_fixed.js

- **Input:** `Aylin, Murad, null, Leyla`
- **Expected Output:** `AYLIN, MURAD, LEYLA`
- **Actual Output:** `AYLIN, MURAD, LEYLA`
- **Status:** PASS
- **Fix Confirmation:** Added a null check before accessing user properties and converting names to uppercase.

## Bug 4 – bug4_fixed.py

- **Input:** `[1, 2, 3, 4, 5]`
- **Expected Output:** `1, 2, 3, 4, 5`
- **Actual Output:** `1, 2, 3, 4, 5`
- **Status:** PASS
- **Fix Confirmation:** Corrected the loop range to print all list elements.

## Bug 5 – bug5_fixed.js

- **Input:** `[8, 100, 25, 3, 42]`
- **Expected Output:** `[3, 8, 25, 42, 100]`
- **Actual Output:** `[3, 8, 25, 42, 100]`
- **Status:** PASS
- **Fix Confirmation:** Added a numerical comparison function to sort scores in ascending order.

## Bug 6 – bug6_fixed.c

- **Input:** `10, 15, 20`
- **Expected Output:** `Total: 45, Average: 15.00`
- **Actual Output:** `Total: 45, Average: 15.00`
- **Status:** PASS
- **Fix Confirmation:** Corrected the average calculation using float to avoid integer division.
