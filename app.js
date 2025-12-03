const ui=document.getElementById('ui');
const out=document.getElementById('out');
const sample='fast feedback beats slow perfection in coding loops';
ui.innerHTML=`<div class="col"><small>Type this:</small><div>${sample}</div><textarea id="input"></textarea><button id="start">Start 30s</button></div>`;
let t=30, timer=null, running=false;
function stop(){running=false;clearInterval(timer);timer=null;document.getElementById('start').textContent='Start 30s';}
function score(){const w=document.getElementById('input').value.trim().split(/\s+/).filter(Boolean).length;const wpm=Math.round(w*2);out.textContent=`Seconds left: ${t}\nWords typed: ${w}\nEstimated WPM: ${wpm}`;}
ui.onclick=(e)=>{if(e.target.id!=='start')return;if(running){stop();return;}running=true;t=30;document.getElementById('input').value='';document.getElementById('start').textContent='Stop';score();timer=setInterval(()=>{t--;score();if(t<=0)stop();},1000)};
ui.addEventListener('input',score);score();
