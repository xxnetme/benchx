<div align="center">

# benchx

**Zero-dependency CLI command benchmarking suite and statistical runner with warmups and comparisons.**

[![npm version](https://img.shields.io/npm/v/benchx?style=flat-square&color=58a6ff)](https://www.npmjs.com/package/benchx)
[![license](https://img.shields.io/github/license/xxnetme/benchx?style=flat-square&color=3fb950)](LICENSE)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)](#)
[![node](https://img.shields.io/badge/node-%3E%3D18.0.0-blue?style=flat-square)](https://nodejs.org)

<br/>

A lightweight, zero-dependency alternative to `hyperfine` built for Node.js environments and CI/CD pipelines.

```bash
npm i -g github:xxnetme/benchx && benchx "node script.js" "bun script.js"
```

> **Install:** the npm name `benchx` is held by an empty package (no versions, no maintainers), so `npx benchx`
> does not run this tool. Publish under a free name - `benchx-cli` - and change the `bin` entry, or install from the
> repository with `npm i -g github:xxnetme/benchx`.

</div>

---

### Features

* **Statistical Analysis:** Calculates Mean, Median, Min, Max, and Standard Deviation.
* **Side-by-Side Comparison:** Compare 2 or more commands; displays relative speedup factors (e.g. `2.4x faster`).
* **High Precision:** Uses `process.hrtime.bigint()` for nanosecond timing resolution.
* **CI Friendly:** `--json` output for automated performance regression tracking.
* **Warmup Cycles:** Configurable warmup runs to exclude disk cache and JIT cold-start jitter.

---

### CLI Usage

#### Compare package managers or runtimes
```bash
npx benchx "npm --version" "pnpm --version" "bun --version"
```

#### Custom runs & warmup
```bash
npx benchx --runs 30 --warmup 5 "python3 test.py" "pypy3 test.py"
```

#### CI/CD JSON output
```bash
npx benchx --json "npm test" "npm run test:fast" > report.json
```

---

### Programmatic API

```ts
import { compareCommands, benchmarkFn } from "benchx";

// Benchmark arbitrary synchronous function
const stats = benchmarkFn("Array.sort", () => {
    [5, 2, 8, 1, 9].sort();
}, 10_000);

console.log(`Mean: ${stats.meanMs.toFixed(4)} ms`);
```

---

### License

MIT License (c) 2026 [xxnetme](https://github.com/xxnetme)
