const scores = [8, 100, 25, 3, 42];

console.log("Original scores:", scores);

const sortedScores = scores.sort((a, b) => a - b);

console.log("Sorted scores:", sortedScores);

console.log("Lowest score:", sortedScores[0]);

console.log(
    "Highest score:",
    sortedScores[sortedScores.length - 1]
);