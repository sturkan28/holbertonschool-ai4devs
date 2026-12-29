// Bug 5: Misuse of a Library Method
// Intended: Sort scores from smallest to largest.

const scores = [8, 100, 25, 3, 42];

console.log("Original scores:", scores);

const sortedScores = scores.sort();

console.log("Sorted scores:", sortedScores);

console.log("Lowest score:", sortedScores[0]);

console.log(
    "Highest score:",
    sortedScores[sortedScores.length - 1]
);

console.log("Sorting completed.");