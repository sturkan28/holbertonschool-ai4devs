# Debugging Reports

## Bug Report – bug1.py

- **File Name:** bug1.py
- **Bug Summary:** The program could not correctly calculate the sum of two user inputs because the inputs were treated as strings.
- **Root Cause:** The input values were not converted from strings to integers before addition.
- **Resolution:**
  - **AI-generated:** Suggested converting inputs to integers and checking whether they contain valid numbers.
  - **Manual Fix:** Added `isdigit()` validation and used `int()` to convert the inputs before calculating the sum.
- **Lessons Learned:** User input should be validated and converted to the correct data type before performing calculations.

## Bug Report – bug2.py

- **File Name:** bug2.py
- **Bug Summary:** The program needed to calculate the total and average of three scores and determine whether the result was Pass or Fail.
- **Root Cause:** The calculation and conditional logic needed correction to produce the expected result.
- **Resolution:**
  - **AI-generated:** Suggested correcting the total and average calculations and checking the average against the passing score.
  - **Manual Fix:** Calculated the total, divided it by three, and added an if-else condition with a passing threshold of 60.
- **Lessons Learned:** Mathematical calculations and conditional statements should be tested with different input values.

## Bug Report – bug3.js

- **File Name:** bug3.js
- **Bug Summary:** The program could not safely display user names when the list contained a null value.
- **Root Cause:** The code attempted to access object properties without checking whether the object was null.
- **Resolution:**
  - **AI-generated:** Suggested checking for null values before accessing user properties.
  - **Manual Fix:** Added `if (userList[i] !== null)` and converted each valid name to uppercase using `toUpperCase()`.
- **Lessons Learned:** Always validate objects before accessing their properties to prevent runtime errors.

## Bug Report – bug4.py

- **File Name:** bug4.py
- **Bug Summary:** The program needed to print all elements of a list correctly.
- **Root Cause:** The loop range needed to be corrected to cover all list indexes.
- **Resolution:**
  - **AI-generated:** Suggested using the list length to define the loop range.
  - **Manual Fix:** Used `range(0, len(numbers))` to access and print every element.
- **Lessons Learned:** Understanding list indexes and loop boundaries helps prevent missing elements and index errors.

## Bug Report – bug5.js

- **File Name:** bug5.js
- **Bug Summary:** The program did not correctly sort numerical scores in ascending order.
- **Root Cause:** JavaScript's default sort method compares values as strings instead of numbers.
- **Resolution:**
  - **AI-generated:** Suggested using a numerical comparison function with the sort method.
  - **Manual Fix:** Added `(a, b) => a - b` to sort the scores numerically and display the lowest and highest values.
- **Lessons Learned:** Always use a comparison function when sorting numbers in JavaScript.

## Bug Report – bug6.c

- **File Name:** bug6.c
- **Bug Summary:** The program needed to calculate and display the average of three numbers accurately.
- **Root Cause:** Integer division can remove the decimal part of a calculation.
- **Resolution:**
  - **AI-generated:** Suggested using floating-point division for the average calculation.
  - **Manual Fix:** Changed the average variable to `float` and used `(float) total / 3`.
- **Lessons Learned:** Choosing the correct data type is important for accurate mathematical calculations in C.