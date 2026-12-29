# Bug 4: Off-by-one Error
# Intended: Print all numbers from 1 to 5.

numbers = [1, 2, 3, 4, 5]

print("Numbers in the list:")

for index in range(1, len(numbers)):
    print(numbers[index])

print("Finished printing numbers.")

print("Expected number of items:", len(numbers))