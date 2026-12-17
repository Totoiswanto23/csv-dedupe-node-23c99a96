// main.mjs — dedupe CSV rows in one O(n) pass. Whole-line comparison, so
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
  const nl=s.indexOf("\n",i);
  let end=nl<0?s.length:nl;
  if(end>i&&s.charCodeAt(end-1)===13)end--;
  const row=s.slice(i,end),n=seen.size;
  seen.add(row);
  if(seen.size>n)out.push(row);
  i=nl<0?s.length:nl+1;
}
mkdirSync("/output",{recursive:true});
writeFileSync("/output/"+id.slice(0,-3)+".out",out.length?out.join("\n")+"\n":"");
