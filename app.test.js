import test from 'node:test'; import assert from 'node:assert';
import { spawn } from 'node:child_process';
import { points, nextOver, grounded } from './logic.js';
test('scoring, locking and grounding rules',()=>{
  assert.equal(points('0-5',4),10); assert.equal(points('6-10',12),3); assert.equal(points('0-5',15),0);
  assert.deepEqual(nextOver({innings:1,over:20}),{innings:2,over:1});
  assert.equal(grounded('Kohli has 87 now',{runs:4,over:2,ball:1}),false);
});
test('API contract',async()=>{
  const s=spawn('node',['server.js'],{env:{...process.env,PORT:'3999',DB_PATH:':memory:',TICK_MS:'200',GROQ_API_KEY:''}});
  try{
    await new Promise(r=>s.stdout.once('data',r));
    const u='http://localhost:3999/api', post=(p,b,t)=>fetch(u+p,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify(b)});
    assert.equal((await (await fetch(u+'/health')).json()).status,'ok');
    const {token}=await (await post('/auth/signup',{email:'a@b.com',password:'secret1',name:'A'})).json();
    assert.equal((await post('/matches/demo/simulate',{},token)).status,403);
    assert.equal((await post('/matches/demo/chat',{text:'you idiot'},token)).status,422);
    const codes=[]; for(let i=0;i<5;i++) codes.push((await post('/matches/demo/chat',{text:'go India'},token)).status);
    assert.equal(codes.at(-1),429);
    const seqs=[]; const ws=new WebSocket('ws://localhost:3999/ws?matchId=demo&since=0');
    await new Promise(r=>ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.type==='ball'&&seqs.push(m.seq)===5) r();});
    ws.close(); assert.deepEqual(seqs,[1,2,3,4,5]);
  }finally{s.kill();}
});
