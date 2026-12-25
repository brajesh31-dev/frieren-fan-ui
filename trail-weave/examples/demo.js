import '../trail-weave.js';
const first=document.getElementById('first'),second=document.getElementById('second'),result=document.getElementById('result');
document.getElementById('run').addEventListener('click',()=>{first.path=['inn','bridge','camp'];const pass=first.state.distance===8&&second.state.distance===0;result.dataset.pass=String(pass);result.textContent=pass?'PASS: DISTANCE 8, SECOND 0':'FAIL: independent route mismatch';});
