import type { RunStats } from "./types.js";

export function calculateStats(command: string, samplesMs: number[]): RunStats {
    const n = samplesMs.length;
    if (n === 0) {
        return {
            command,
            runs: 0,
            meanMs: 0,
            medianMs: 0,
            minMs: 0,
            maxMs: 0,
            stdDevMs: 0,
            samples: []
        };
    }

    const sorted = [...samplesMs].sort((a, b) => a - b);
    const sum = sorted.reduce((acc, val) => acc + val, 0);
    const meanMs = sum / n;

    const medianMs = n % 2 === 0
        ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2
        : sorted[Math.floor(n / 2)];

    const variance = sorted.reduce((acc, val) => acc + Math.pow(val - meanMs, 2), 0) / n;
    const stdDevMs = Math.sqrt(variance);

    return {
        command,
        runs: n,
        meanMs,
        medianMs,
        minMs: sorted[0],
        maxMs: sorted[n - 1],
        stdDevMs,
        samples: sorted
    };
}
