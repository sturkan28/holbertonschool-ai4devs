#include <stdio.h>

// Fixed: Correct average calculation using float.

int main() {
    int number1 = 10;
    int number2 = 15;
    int number3 = 20;

    int total = number1 + number2 + number3;

    float average = (float) total / 3;

    printf("Number 1: %d\n", number1);
    printf("Number 2: %d\n", number2);
    printf("Number 3: %d\n", number3);

    printf("Total: %d\n", total);
    printf("Average: %.2f\n", average);

    return 0;
}