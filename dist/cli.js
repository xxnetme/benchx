#!/usr/bin/env node
import { compareCommands } from "./index.js";
const VERSION = "1.0.0";
const HELP = `
benchx — Zero-dependency CLI micro-benchmark & comparison tool

Usage:
  benchx "<cmd1>" "<cmd2>" ...     Compare execution speed of commands

Options:
  -r, --runs <number>               Number of timed runs (default: 10)
  -w, --warmup <number>             Number of warmup runs (default: 2)
  --json                            Output raw metrics as JSON
  -v, --version                     Display version
  -h, --help                        Display help message

Examples:
  $ benchx "node -v" "bun -v"
  $ benchx --runs 20 "npm --version" "pnpm --version"
`;
async function main() {
    const args = process.argv.slice(2);
    if (args.includes("-h") || args.includes("--help") || args.length === 0) {
        console.log(HELP);
        return;
    }
    if (args.includes("-v") || args.includes("--version")) {
        console.log(`benchx v${VERSION}`);
        return;
    }
    const json = args.includes("--json");
    let runs = 10;
    const rIdx = args.indexOf("-r") !== -1 ? args.indexOf("-r") : args.indexOf("--runs");
    if (rIdx !== -1 && args[rIdx + 1]) {
        runs = parseInt(args[rIdx + 1], 10) || 10;
    }
    let warmup = 2;
    const wIdx = args.indexOf("-w") !== -1 ? args.indexOf("-w") : args.indexOf("--warmup");
    if (wIdx !== -1 && args[wIdx + 1]) {
        warmup = parseInt(args[wIdx + 1], 10) || 2;
    }
    const commands = args.filter(a => !a.startsWith("-") && a !== `${runs}` && a !== `${warmup}`);
    if (commands.length === 0) {
        console.log(HELP);
        return;
    }
    if (!json) {
        console.log(`\nBenchmarking ${commands.length} command(s) (${runs} runs, ${warmup} warmups)...\n`);
    }
    const comparison = compareCommands(commands, { runs, warmup });
    if (json) {
        console.log(JSON.stringify(comparison, null, 2));
        return;
    }
    console.log("┌──────────────────────────────────┬──────────────┬──────────────┬──────────────┐");
    console.log("│ Command                          │ Mean         │ Min … Max    │ ± StdDev     │");
    console.log("├──────────────────────────────────┼──────────────┼──────────────┼──────────────┤");
    for (const r of comparison.results) {
        const cmdStr = r.command.length > 32 ? r.command.slice(0, 29) + "..." : r.command.padEnd(32);
        const meanStr = `${r.meanMs.toFixed(2)} ms`.padEnd(12);
        const minMaxStr = `${r.minMs.toFixed(1)} … ${r.maxMs.toFixed(1)}`.padEnd(12);
        const devStr = `± ${r.stdDevMs.toFixed(2)} ms`.padEnd(12);
        console.log(`│ ${cmdStr} │ ${meanStr} │ ${minMaxStr} │ ${devStr} │`);
    }
    console.log("└──────────────────────────────────┴──────────────┴──────────────┴──────────────┘\n");
    if (comparison.summary.length > 0) {
        console.log("Summary:");
        for (const line of comparison.summary) {
            console.log(`  \x1b[32m✔\x1b[0m ${line}`);
        }
        console.log("");
    }
}
main().catch(err => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=cli.js.map