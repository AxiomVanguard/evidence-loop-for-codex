#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const statuses = new Set(["pending","pass","fail","blocked"]);
const kinds = new Set(["command","artifact","observation","calculation","source"]);
const outcomes = new Set(["pass","fail","info"]);
const nonempty = v => typeof v === "string" && v.trim().length > 0;
const obj = v => v !== null && typeof v === "object" && !Array.isArray(v);
const inside = (root, target) => {
  const rel = path.relative(root,target);
  return rel !== "" && rel !== ".." && !rel.startsWith(".."+path.sep) && !path.isAbsolute(rel);
};
function checkPath(root, value) {
  if (!nonempty(value) || path.isAbsolute(value) || path.win32.isAbsolute(value) ||
      /^[A-Za-z]:/.test(value) || value.includes("://")) return "path must be a relative local file";
  const target = path.resolve(root,value.replace(/\\/g,path.sep));
  if (!inside(root,target)) return "path escapes or names root";
  try {
    const real = fs.realpathSync(target);
    if (!inside(root,real)) return "path resolves outside root";
    if (!fs.statSync(real).isFile()) return "path must identify an existing file";
  } catch (_) { return "path is missing or inaccessible"; }
  return null;
}
function audit(state, root=process.cwd()) {
  const errors=[], remaining=[];
  if (!obj(state)) return {code:2,errors:["state must be an object"],remaining};
  if (state.version!==1) errors.push("version must be 1");
  if (!nonempty(state.goal)) errors.push("goal is required");
  let realRoot;
  try {
    realRoot=fs.realpathSync(root);
    if (!fs.statSync(realRoot).isDirectory()) throw new Error("not directory");
  } catch (_) { return {code:2,errors:["root must be an accessible directory"],remaining}; }
  if (!Array.isArray(state.criteria)||!state.criteria.length) errors.push("criteria must be a nonempty array");
  else {
    const ids=new Set();
    state.criteria.forEach((c,i)=>{
      const loc="criteria["+i+"]";
      if (!obj(c)) {errors.push(loc+" must be an object");return;}
      if (!nonempty(c.id)||ids.has(c.id)) errors.push(loc+": missing or duplicate id");
      else ids.add(c.id);
      if (!nonempty(c.expectation)) errors.push(loc+": expectation required");
      if (!statuses.has(c.status)) errors.push(loc+": invalid status");
      if (c.status!=="pass") remaining.push(c.id||loc);
      if (!Array.isArray(c.evidence)) errors.push(loc+": evidence must be an array");
      else {
        c.evidence.forEach((e,j)=>{
          const field=loc+".evidence["+j+"]";
          if (!obj(e)){errors.push(field+" must be an object");return;}
          if (!kinds.has(e.kind)||!nonempty(e.method)||!nonempty(e.actual)||!outcomes.has(e.outcome))
            errors.push(field+": invalid kind, method, actual or outcome");
          if ("path" in e) {
            const issue=checkPath(realRoot,e.path);
            if (issue) errors.push(field+": "+issue);
          }
        });
        const last=c.evidence[c.evidence.length-1];
        if (c.status==="pass"&&(!last||last.outcome!=="pass")) errors.push(loc+": pass requires final passing evidence");
      }
    });
  }
  if (!Array.isArray(state.blockers)||state.blockers.some(b=>!nonempty(b))) errors.push("blockers must be nonempty descriptions");
  else state.blockers.forEach((_,i)=>remaining.push("blocker["+i+"]"));
  if (typeof state.next_action!=="string") errors.push("next_action must be a string");
  else if (remaining.length&&!nonempty(state.next_action)) errors.push("incomplete state requires next_action");
  else if (!remaining.length&&nonempty(state.next_action)) errors.push("complete state must have empty next_action");
  return {code:errors.length?2:remaining.length?1:0,errors,remaining};
}
function main(args){
  if(args.length===1&&["--help","-h"].includes(args[0])){
    console.log("Usage: node audit.cjs <state.json> [--root <workspace>]");return 0;
  }
  if(!(args.length===1||(args.length===3&&args[1]==="--root"))||args[0].startsWith("-")){
    console.error("Usage: node audit.cjs <state.json> [--root <workspace>]");return 2;
  }
  try{
    const state=JSON.parse(fs.readFileSync(args[0],"utf8").replace(/^\uFEFF/,""));
    const r=audit(state,args[2]||process.cwd());
    r.errors.forEach(e=>console.error("Invalid: "+e));
    r.remaining.forEach(e=>console.log("Remaining: "+e));
    console.log(r.code===0?"Declared criteria structurally complete; verify underlying evidence separately.":r.code===1?"Not complete.":"Invalid record.");
    return r.code;
  }catch(_){console.error("Invalid: unable to read or parse state JSON.");return 2;}
}
module.exports={audit,main};
if(require.main===module)process.exitCode=main(process.argv.slice(2));
