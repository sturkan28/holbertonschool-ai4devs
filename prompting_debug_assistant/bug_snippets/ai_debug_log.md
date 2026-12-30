## Bug 1 - bug1.py
AI Diagnosis: The if statement is missing a colon (:), causing a syntax error. The code also requires correct indentation inside the if and else blocks.
Suggested Fix: Add a colon after the if condition and correct the indentation of the statements inside both conditional blocks.
Alternative Fixes Tested: None.
Result: Fix works as expected. The program correctly adds two valid integer inputs and displays an error message if the inputs contain non-digit characters.

## Bug 2 - bug2.py
AI Diagnosis: The average is calculated incorrectly because total is divided by 2 instead of 3. Since there are three scores, the program should divide the total by 3.
Suggested Fix: Change average = total / 2 to average = total / 3.
Alternative Fixes Tested: None.
Result: Fix works as expected. The correct total is 240 and the average is 80. The program correctly displays Result: Pass.

## Bug 3 - bug3.js
AI Diagnosis: The code throws a TypeError because one element in the users array is null. When the loop reaches this element, it tries to access .name, but null does not have any properties.
Suggested Fix: Add a null check before accessing the name property. For example:
if (userList[i] !== null) {
    const name = userList[i].name;
    console.log(name.toUpperCase());
}
Alternative Fixes Tested: None.
Result: Fix works as expected. The program skips the null value and displays the names Aylin, Murad, and Leyla in uppercase. Finally, it prints "All users displayed."

## Bug 4 - bug4.py
AI Diagnosis: The loop starts at index 1 instead of 0, which skips the first element (1) in the list.
Suggested Fix: Change range(1, len(numbers)) to range(0, len(numbers)) or simply range(len(numbers)).
Alternative Fixes Tested: None.
Result: Fix works as expected. The program displays all five numbers (1, 2, 3, 4, 5) instead of skipping the first element. The expected number of items is 5.

## Bug 5 - bug5.js
AI Diagnosis: The sort() method sorts array elements alphabetically (as strings) by default, rather than numerically. This causes numbers like 100 to appear before 25 and 3.
Suggested Fix: Add a comparison function to the sort() method: scores.sort((a, b) => a - b). This sorts the numbers in ascending numerical order.
Alternative Fixes Tested: None.
Result: Fix works as expected. The sorted scores become [3, 8, 25, 42, 100]. The lowest score is 3, and the highest score is 100.

## Bug 6 - bug6.c
AI Diagnosis: The average is calculated incorrectly because the total is divided by 2 instead of 3. There are three numbers, so the program should divide the total by 3. Additionally, using int for the average removes any decimal part of the result.
Suggested Fix: Change int average = total / 2; to float average = (float) total / 3; and change the average's printf format specifier from %d to %.2f.
Alternative Fixes Tested: None.
Result: Fix works as expected. The total is 45, and the correct average is 15.00. The program displays all three numbers, their total, and their average correctly.