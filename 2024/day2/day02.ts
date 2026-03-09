import { readFileSync } from "fs";

function isSafe(report: number[]): boolean {
  const increasing = report[1] > report[0];
  for (let i = 1; i < report.length; i++) {
    const diff = report[i] - report[i - 1];
    const absDiff = Math.abs(diff);
    if (absDiff < 1 || absDiff > 3) return false;
    if (increasing && diff < 0) return false;
    if (!increasing && diff > 0) return false;
  }
  return true;
}

function main() {
  const lines = readFileSync("input.txt", "utf8").trim().split(/\r?\n/);
  const reports = lines.map((line) => line.trim().split(/\s+/).map(Number));
  console.log(reports.filter(isSafe).length);
}

main();