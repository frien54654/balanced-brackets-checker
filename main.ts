import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const data = readFileSync(inputDirectory + "/" + fileName);

// Expected closing bracket for each opening bracket byte.
const expectedClose: Record<number, number> = {
  40: 41, // ( -> )
  91: 93, // [ -> ]
  123: 125, // { -> }
};

const answers: string[] = [];
let stack: number[] = [];
let balanced = true;

for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if (byte === 10) {
    // End of a line: balanced only if nothing is left open.
    answers.push(balanced && stack.length === 0 ? "true" : "false");
    stack = [];
    balanced = true;
  } else if (!balanced) {
    // Already unbalanced; skip to the end of the line.
    continue;
  } else if (expectedClose[byte] !== undefined) {
    stack.push(expectedClose[byte]);
  } else if (byte === 41 || byte === 93 || byte === 125) {
    if (stack.pop() !== byte) {
      balanced = false;
    }
  }
  // Every other byte is ignored entirely.
}

writeFileSync(
  outputDirectory + "/" + fileName.slice(0, -2) + "out",
  answers.join("\n") + "\n",
);
