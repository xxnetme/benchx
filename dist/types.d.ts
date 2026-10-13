export interface BenchmarkOptions {
    runs?: number;
    warmup?: number;
    silent?: boolean;
}
export interface RunStats {
    command: string;
    runs: number;
    meanMs: number;
    medianMs: number;
    minMs: number;
    maxMs: number;
    stdDevMs: number;
    samples: number[];
}
export interface ComparisonResult {
    results: RunStats[];
    fastest: RunStats;
    summary: string[];
}
//# sourceMappingURL=types.d.ts.map