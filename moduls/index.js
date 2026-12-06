import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";
import {
  displayAllScores,
  averagePerTest,
  averagePerStudent,
  selectRandomStudent
} from "./scores.js";

const rl = readline.createInterface({ input, output });

async function run() {
  const q1 = await rl.question("Would you like to display all scores? Y/N: ");
  if (q1.trim().toLowerCase() === "y") {
    displayAllScores();
  }

  console.log();
  const q2 = await rl.question("Would you like to average the scores for each test? Y/N: ");
  if (q2.trim().toLowerCase() === "y") {
    averagePerTest();
  }

  console.log();
  const q3 = await rl.question("Would you like to average the scores for each student? Y/N: ");
  if (q3.trim().toLowerCase() === "y") {
    averagePerStudent();
  }

  console.log();
  const q4 = await rl.question("Would you like to select a random student? Y/N: ");
  if (q4.trim().toLowerCase() === "y") {
    selectRandomStudent();
  }

  rl.close();
}

run();