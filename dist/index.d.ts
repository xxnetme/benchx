import type { BenchmarkOptions, ComparisonResult, RunStats } from "./types.js";
export * from "./types.js";
export * from "./stats.js";
export declare function benchmarkCommand(command: string, options?: BenchmarkOptions): RunStats;
export declare function compareCommands(commands: string[], options?: BenchmarkOptions): ComparisonResult;
export declare function benchmarkFn(name: string, fn: () => void, runs?: number): RunStats;
//# sourceMappingURL=index.d.ts.map