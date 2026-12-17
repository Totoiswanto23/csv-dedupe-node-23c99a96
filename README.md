# Fastest CSV Dedupe Sprint in Node

![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)
![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Totoiswanto23/csv-dedupe-node-23c99a96/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Totoiswanto23/csv-dedupe-node-23c99a96/reward.svg)

One short Node program, `main.mjs`, that reads a CSV file from
`/input/<id>.in` and writes the deduplicated CSV to `/output/<id>.out`:
the header printed once unchanged, exact duplicate data rows removed
keeping the first occurrence in original order, rows compared as whole
lines, a single trailing empty line ignored, and every output line
ending in a newline.

Bounty: [Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=makefun)

## How it works

- **Whole lines, no CSV parsing** — quoted commas and quotes are never
  split, so they survive byte-for-byte and cost nothing per row.
- **One `indexOf` scan** over the input string: no `split()` array of
  every line, no regex, each line sliced exactly once.
- **One `Set.add` per row** — a size change marks a first occurrence
  (the header is added first, so it is printed exactly once), keeping
  original order with O(1) average lookup.
- A final newline ends the loop, so the single trailing empty line is
  ignored, while a blank row before it is real data kept once. CRLF
  input is normalized to LF output.
- Kept rows are joined once and written in a single `writeFileSync`.

Complexity: O(n) time in input size, O(u) extra memory for the `u`
unique rows (plus the input/output strings).

`main.ts` is the make.fun entry shim: it writes the `main.mjs` program
text (994 characters, gate max 1000) to `/output/entry.txt`.

## Run

```sh
mkdir -p /input /output
printf 'id,name\n1,ana\n2,bob\n1,ana\n' > /input/demo.in
node main.mjs
cat /output/demo.out
# id,name
# 1,ana
# 2,bob
```

Built for [make.fun](https://make.fun/?ref=r011v8ch)
