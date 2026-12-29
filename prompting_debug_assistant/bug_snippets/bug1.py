# Bug 1: Syntax Error
# Intended: Calculate the sum of two numbers.

first = input("Enter first number: ")
second = input("Enter second number: ")

if first.isdigit() and second.isdigit()
    total = int(first) + int(second)
    print("Sum:", total)
else:
    print("Invalid input. Enter numbers only.")

print("Program finished.")