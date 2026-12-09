const fs = require("fs");

// INPUT GATHERING & CLEANING

const rawInput = fs.readFileSync("./adventOfCode2Input.txt", {
    encoding: "utf-8",
});

// #region PART 1

const colors = ['r','o','y','g','b','v'];

const mapOfDistanceFromAndToEachColor = {};

// build map of offset costs for each colors
for (const [index, color] of colors.entries()) {

    mapOfDistanceFromAndToEachColor[color] = {};

    let i = index;
    let counter = 0;

    do {

        mapOfDistanceFromAndToEachColor[color][colors[i]] = counter === 0 ? colors.length : counter;
        counter++;
        i++;
        i = i % colors.length

    } while (i !== index);

}

let result = 0;

let startingColor = 'r';
for (const nextColor of rawInput) {
    result += mapOfDistanceFromAndToEachColor[startingColor][nextColor];
    startingColor = nextColor;
}

console.log(result);
 
// #region PART 2

const mapOfInstructionsLeft = rawInput
    .split('')
    .reduce((acc, val) => {
        acc[val] === undefined ? acc[val] = 1 : acc[val]++;
        return acc;
    },{})



const mapOfBestNextColorPerColor = colors
    .reduce((acc, color) => {
            acc[color] = colors.toSorted((a, b) => mapOfDistanceFromAndToEachColor[color][b] - mapOfDistanceFromAndToEachColor[color][a])
            return acc;
        }, {}
    );

    
let result2 = 0;
    
startingColor = 'r';

outerwhile: while (true) {

    const bestNextColorOrdered = mapOfBestNextColorPerColor[startingColor];

    for (const [index, color] of bestNextColorOrdered.entries()) {

        if ([0, undefined].includes(mapOfInstructionsLeft[color])) continue;

        result2 += bestNextColorOrdered.length - index; 

        mapOfInstructionsLeft[color]--;

        startingColor = color;

        continue outerwhile;

    }

    break;
}

console.log(result2);