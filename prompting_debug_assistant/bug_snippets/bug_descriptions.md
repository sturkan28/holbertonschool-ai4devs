# Bug Descriptions

## Bug 1 – bug1.py
**Intended Behavior:** Ask the user to enter two numbers, calculate their sum, and display the result.

**Issue Type:** Syntax Error.

**Notes:** The if statement is missing a colon at the end, which causes a syntax error.

## Bug 2 – bug2.py
**Intended Behavior:** Calculate the average of three test scores and display whether the student passed or failed.

**Issue Type:** Logical Error.

**Notes:** The program divides the total score by 2 instead of 3, resulting in an incorrect average.

## Bug 3 – bug3.js
**Intended Behavior:** Display all user names in uppercase.

**Issue Type:** Runtime Exception.

**Notes:** One element in the array is null. Accessing its name property causes a TypeError.

## Bug 4 – bug4.py
**Intended Behavior:** Print all numbers from the list, including the first and last elements.

**Issue Type:** Off-by-one Error.

**Notes:** The loop starts at index 1 instead of index 0, so the first element is skipped.

## Bug 5 – bug5.js
**Intended Behavior:** Sort numerical scores from smallest to largest.

**Issue Type:** Misuse of Library Method.

**Notes:** The default JavaScript sort() method compares values as strings instead of numbers.

## Bug 6 – bug6.c
**Intended Behavior:** Calculate the average of three numbers and display the result accurately.

**Issue Type:** Data Type Misuse.

**Notes:** The program divides the total by 2 instead of 3 and uses an integer variable for the average, which cannot preserve decimal values.