#include <stdio.h>

// Bug 6: Data Type Misuse
// Intended: Calculate the average of three numbers.

int main() {
    int number1 = 10;
    int number2 = 15;
    int number3 = 20;

    int total = number1 + number2 + number3;

    int average = total / 2;

    printf("Number 1: %d\n", number1);
    printf("Number 2: %d\n", number2);
    printf("Number 3: %d\n", number3);

    printf("Total: %d\n", total);
    printf("Average: %d\n", average);

    return 0;
}