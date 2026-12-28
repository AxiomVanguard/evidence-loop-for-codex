"use strict";
const assert=require("assert");
const fs=require("fs"),path=require("path"),os=require("os");
const {spawnSync}=require("child_process");
const {audit}=require("../skills/evidence-loop/scripts/audit.cjs");
const root=fs.mkdtempSync(path.join(os.tmpdir(),"evidence-loop-test-"));
fs.writeFileSync(path.join(root,"result.txt"),"synthetic evidence");
const valid=()=>({version:1,goal:"Synthetic test",criteria:[{id:"values",expectation:"Values match",status:"pass",evidence:[{kind:"artifact",method:"compare fixture",actual:"agree",outcome:"pass",path:"result.txt"}]}],blockers:[],next_action:""});
let count=0;
function test(name,fn){fn(); count++; console.log("PASS "+name);}
try {
  test("valid passing state",()=>assert.deepStrictEqual(audit(valid(),root),{code:0,errors:[],remaining:[]}));
  test("pending criterion",()=>{const s=valid();s.criteria[0].status="pending";s.criteria[0].evidence=[];s.next_action="Run check";assert.strictEqual(audit(s,root).code,1);});
  test("missing and failed final evidence",()=>{const s=valid();s.criteria[0].evidence[0].outcome="fail";assert.strictEqual(audit(s,root).code,2);s.criteria[0].evidence=[];assert.strictEqual(audit(s,root).code,2);});
  test("duplicate ids and malformed evidence",()=>{const s=valid();s.criteria.push(JSON.parse(JSON.stringify(s.criteria[0])));assert.strictEqual(audit(s,root).code,2);s.criteria.pop();delete s.criteria[0].evidence[0].actual;assert.strictEqual(audit(s,root).code,2);});
  test("unsafe and nonexistent paths",()=>{const s=valid();for(const value of ["missing.txt",path.join(root,"result.txt"),".","../outside.txt","..\\outside.txt","C:\\private.txt","https://example.com/file"]){s.criteria[0].evidence[0].path=value;assert.strictEqual(audit(s,root).code,2,value);}});
  test("unresolved blocker and next action",()=>{const s=valid();s.blockers.push("Input missing");s.next_action="Obtain input";assert.strictEqual(audit(s,root).code,1);s.next_action="";assert.strictEqual(audit(s,root).code,2);});
  test("invalid contract",()=>{assert.strictEqual(audit(null,root).code,2);const s=valid();s.criteria=[];assert.strictEqual(audit(s,root).code,2);});
  test("source evidence needs no file",()=>{const s=valid();s.criteria[0].evidence=[{kind:"source",method:"synthetic source",actual:"agrees",outcome:"pass"}];assert.strictEqual(audit(s,root).code,0);});
  test("CLI exit codes and malformed JSON",()=>{const script=path.resolve(__dirname,"../skills/evidence-loop/scripts/audit.cjs");const record=path.join(root,"state.json");const run=()=>spawnSync(process.execPath,[script,record,"--root",root],{encoding:"utf8"}).status;const s=valid();fs.writeFileSync(record,JSON.stringify(s));assert.strictEqual(run(),0);s.criteria[0].status="fail";s.next_action="Fix";fs.writeFileSync(record,JSON.stringify(s));assert.strictEqual(run(),1);fs.writeFileSync(record,"{bad");assert.strictEqual(run(),2);});
  console.log(count+" tests passed");
} finally {
  for(const name of fs.readdirSync(root)) fs.unlinkSync(path.join(root,name));
  fs.rmdirSync(root);
}
