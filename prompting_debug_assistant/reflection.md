# Reflection on AI-Assisted Debugging

## Introduction

During this project, I worked with six buggy code examples written in Python, JavaScript, and C. I used AI assistance to identify errors, understand their causes, and find possible solutions. After receiving suggestions, I reviewed and tested the corrected code. This process helped me understand both the advantages and limitations of using AI in debugging.

## AI Strengths

AI was particularly helpful with bugs that had clear and common programming errors. For example, Bug 1 involved adding two user inputs without properly converting their data types. AI helped identify that input values were strings and suggested converting them into integers. Bug 5 was also relatively easy to solve because JavaScript's default sorting method does not automatically sort numbers numerically. AI suggested using a comparison function, `(a, b) => a - b`.

Another strength was that AI explained the reasons behind errors instead of only providing corrected code. This made it easier to understand the solutions and learn from them. Overall, AI reduced the time needed to identify common programming mistakes.

## AI Weaknesses

Although AI provided useful suggestions, its answers still required careful checking. Some solutions needed additional review to ensure that they matched the expected results. For example, Bug 3 required handling a null value in a JavaScript array. The solution had to ensure that the program skipped null values while displaying the remaining names correctly.

AI can also provide code that appears correct but may contain missing details or fail in certain situations. Therefore, receiving a solution does not automatically mean that the bug is completely fixed.

## Human Role

Human judgment was important throughout the debugging process. I had to compare AI suggestions with the original task requirements, review the corrected code, and check whether the expected output matched the actual output.

For example, in Bug 6, it was important to understand why integer division could affect the average calculation in C. Using a float variable and converting the total before division helped produce the correct decimal result.

I also had to organize the project files correctly and make sure that the validation and debugging reports followed the required structure. These tasks required attention to instructions and could not be completed simply by accepting AI-generated code.

## Conclusion

This project showed me that AI can be a valuable assistant in real-world debugging, especially when dealing with common programming errors. It can explain problems, suggest solutions, and make the debugging process faster. However, AI is not always completely reliable. Its suggestions must be reviewed, tested, and compared with the actual requirements.

I learned that the best approach is to combine AI assistance with human reasoning. AI can help developers work more efficiently, but human judgment is still necessary to verify solutions and make sure that the final code is correct.