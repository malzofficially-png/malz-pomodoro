'use strict';
let lengths=read('lengths',[25,5]), mode=0, timer=null, deadline, remaining;
$('focusMin').value=lengths[0];$('breakMin').value=lengths[1];
function stats(record=false){
  const day=new Date().toDateString();
  let data=read('stats',{});
  if(day!==data.day)data={day,count:0,minutes:0};
  if(record){data.count++;data.minutes+=lengths[0];save('stats',data);}
  $('total').textContent=data.count+(data.count===1?' session':' sessions');
  $('minutes').textContent=data.minutes+' minutes of focus';
}
function paint(){
  const seconds=Math.ceil(remaining/1000);
  $('clock').textContent=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':');
  document.querySelector('.dial').style.setProperty('--left',remaining/(lengths[mode]*600)+'%');
  $('toggle').textContent=timer?'Pause':remaining===lengths[mode]*60000?'Start':'Resume';
}
function reset(next){
  clearInterval(timer);timer=null;mode=next;remaining=lengths[mode]*60000;
  $('work').setAttribute('aria-pressed',mode===0);$('break').setAttribute('aria-pressed',mode===1);
  $('state').textContent=mode?'Ready to rest':'Ready to focus';paint();
}
function tick(){
  remaining=Math.max(0,deadline-Date.now());
  if(!remaining){
    if(!mode)stats(true);
    notify(mode?'Break complete':'Focus complete. Take a break.');reset(1-mode);
  }else paint();
}
$('toggle').onclick=()=>{
  if(timer){tick();if(timer){clearInterval(timer);timer=null;$('state').textContent='Paused';}}
  else{deadline=Date.now()+remaining;timer=setInterval(tick,250);$('state').textContent=mode?'Resting':'Focusing';}
  paint();
};
$('apply').onclick=()=>{
  const fields=[$('focusMin'),$('breakMin')];
  if(fields.some(el=>!el.value||!el.checkValidity()))return notify('Use whole minutes within the allowed range');
  lengths=fields.map(el=>Number(el.value));save('lengths',lengths);reset(mode);
};
$('reset').onclick=()=>reset(mode);$('work').onclick=()=>reset(0);$('break').onclick=()=>reset(1);
document.addEventListener('visibilitychange',()=>{if(timer)tick();stats();});
reset(0);stats();
