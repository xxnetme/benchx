import { execSync } from "node:child_process";
import { calculateStats } from "./stats.js";
import type { BenchmarkOptions, ComparisonResult, RunStats } from "./types.js";

export * from "./types.js";
export * from "./stats.js";

export function benchmarkCommand(command: string, options: BenchmarkOptions = {}): RunStats {
    const runs = options.runs || 10;
    const warmup = options.warmup ?? 2;

    // Warmups
    for (let i = 0; i < warmup; i++) {
        try {
            execSync(command, { stdio: "ignore" });
        } catch {
            // ignore warmup error
        }
    }

    const samples: number[] = [];

    for (let i = 0; i < runs; i++) {
        const start = process.hrtime.bigint();
        try {
            execSync(command, { stdio: "ignore" });
        } catch {
            // record failure or let it time
        }
        const end = process.hrtime.bigint();
        const durationMs = Number(end - start) / 1_000_000;
        samples.push(durationMs);
    }

    return calculateStats(command, samples);
}

export function compareCommands(commands: string[], options: BenchmarkOptions = {}): ComparisonResult {
    const results: RunStats[] = [];

    for (const cmd of commands) {
        results.push(benchmarkCommand(cmd, options));
    }

    results.sort((a, b) => a.meanMs - b.meanMs);
    const fastest = results[0];

    const summary: string[] = [];
    for (let i = 1; i < results.length; i++) {
        const other = results[i];
        const ratio = (other.meanMs / (fastest.meanMs || 1)).toFixed(2);
        summary.push(`'${fastest.command}' was ${ratio}x faster than '${other.command}'`);
    }

    return {
        results,
        fastest,
        summary
    };
}

export function benchmarkFn(name: string, fn: () => void, runs = 1000): RunStats {
    // Warmup
    for (let i = 0; i < 50; i++) fn();

    const samples: number[] = [];
    for (let i = 0; i < runs; i++) {
        const start = process.hrtime.bigint();
        fn();
        const end = process.hrtime.bigint();
        samples.push(Number(end - start) / 1_000_000);
    }

    return calculateStats(name, samples);
}
