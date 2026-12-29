# Bug 2: Logical Error
# Intended: Calculate the average of three test scores.

score1 = 80
score2 = 90
score3 = 70

total = score1 + score2 + score3

average = total / 2

print("Score 1:", score1)
print("Score 2:", score2)
print("Score 3:", score3)

print("Total:", total)
print("Average:", average)

if average >= 60:
    print("Result: Pass")
else:
    print("Result: Fail")