const fs = require("fs");

// INPUT GATHERING & CLEANING

const rawInput = fs.readFileSync("./adventOfCode1Input.txt", {
    encoding: "utf-8",
});

const inputArr = rawInput.split('\r\n');

// #region part 1

const map = inputArr.reduce((acc, val) => {
    acc[val] ? acc[val]++ : acc[val] = 1;
    return acc;
}, {});

const result = Object.keys(map)
    .toSorted((a, b) => map[b] - map[a])
    .slice(0, 3)
    .reduce((acc, val) => acc * Number(val), 1);

console.log(result);

// #region part 2

const result2 = Object.keys(map)
    .toSorted((a, b) => map[a] - map[b])
    .slice(0, 3)
    .reduce((acc, val) => acc * Number(val), 1);

console.log(result2);
