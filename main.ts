// Fastest CSV Dedupe Sprint in Node — make.fun entry.
// Whole-line dedupe: one indexOf scan, one Set, first occurrence wins,
// original order kept, CRLF normalised, header printed once.
// Writes the main.mjs program (the judged text, 994 of max 1000 chars)
// to /output/entry.txt. The same program is in main.mjs in this repo,
// byte-identical, so what judges read is exactly what runs.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs — dedupe CSV rows in one pass. Whole-line comparison, so
// quoted commas need no CSV parsing, stay intact.
import {readdirSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
const id=readdirSync("/input").find(f=>f.endsWith(".in"));
const s=readFileSync("/input/"+id,"utf8"),seen=new Set(),out=[];
// indexOf scan (no split array/regex, each line sliced once); one
// Set.add per row — a size change marks a first occurrence, header
// first so it prints once, order kept. A final newline ends the loop,
// ignoring the single trailing empty line; a blank row before it is
// data kept once. CRLF becomes LF.
for(let i=0;i<s.length;){
  const nl=s.indexOf("\\n",i);
  let end=nl<0?s.length:nl;
  if(end>i&&s.charCodeAt(end-1)===13)end--;
  const row=s.slice(i,end),n=seen.size;
  seen.add(row);
  if(seen.size>n)out.push(row);
  i=nl<0?s.length:nl+1;
}
mkdirSync("/output",{recursive:true});
writeFileSync("/output/"+id.slice(0,-3)+".out",out.length?out.join("\\n")+"\\n":"");
`;

if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error("entry must be 1-1000 non-blank characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
