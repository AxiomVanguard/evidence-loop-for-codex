#!/usr/bin/env node
"use strict";
const fs = require("fs");
function index(data, label) {
  if (!data || !Array.isArray(data.rows) || !data.rows.length) throw Error(label+" rows missing");
  const map = new Map();
  for (const r of data.rows) {
    if (!r || typeof r.case !== "string" || !r.case.trim() || !Number.isFinite(r.value) ||
        typeof r.unit !== "string" || !r.unit.trim() || map.has(r.case)) throw Error(label+" invalid or duplicate row");
    map.set(r.case,r);
  }
  return map;
}
function compare(source, summary) {
  const expected=index(source,"Source"), actual=index(summary,"Summary"), errors=[];
  for (const [id,e] of expected) {
    if (!actual.has(id)) {errors.push(id+": missing");continue;}
    const a=actual.get(id);
    if (a.value!==e.value) errors.push(id+": value "+a.value+" != "+e.value);
    if (a.unit!==e.unit) errors.push(id+": unit "+a.unit+" != "+e.unit);
  }
  for (const id of actual.keys()) if (!expected.has(id)) errors.push(id+": extra");
  return errors;
}
function main(args) {
  if (args.length!==2) {console.error("Usage: node check.cjs source.json summary.json");return 2;}
  try {
    const read=p=>JSON.parse(fs.readFileSync(p,"utf8").replace(/^\uFEFF/,""));
    const errors=compare(read(args[0]),read(args[1]));
    errors.forEach(e=>console.error(e));
    console.log(errors.length ? errors.length+" discrepancy(s)" : "PASS: all case IDs, values and units match");
    return errors.length?1:0;
  } catch(e) { console.error("Invalid input: "+e.message);return 2; }
}
module.exports={compare,main};
if(require.main===module)process.exitCode=main(process.argv.slice(2));
