const $ = (query, parent = document) => parent.querySelector(query);
const $$ = (query, parent = document) => Array.from(parent.querySelectorAll(query));
const icon = name => '<svg class="icon" aria-hidden="true" focusable="false"><use href="assets/icons.svg#'+name+'"></use></svg>';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function pressed(selector, key, current) {
  $$(selector).forEach(el=>el.setAttribute('aria-pressed',String(el.dataset[key]===current)));
}
function remember(name, data) {
  try { localStorage.setItem('bb-split-'+name,data); } catch {}
}
// Illustrative optical data in arbitrary sensor counts.
let channel = 'ir', playing = false, lastFrame = 0, time = 0, raf;
function drawSignal() {
  const ir = channel === 'ir';
  const base = ir ? 18100 : 12650;
  let path = '', sample;
  for (let x = 0; x <= 500; x += 2) {
    const t = x + time;
    const phase = (t % 116) / 116;
    const pulse = Math.exp(-Math.pow((phase-.23)*10,2)) + .31*Math.exp(-Math.pow((phase-.45)*11,2));
    const y = 91 + Math.sin(t*.035)*6 + Math.sin(t*.55)*1.25 - pulse*(ir ? 67 : 45);
    path += (x ? ' L' : 'M') + x + ' ' + y.toFixed(1);
    sample = Math.round(base + (91-y)*10);
  }
  $('#wave').setAttribute('d',path);
  $('#sample').textContent = sample.toLocaleString('en-IN')+' counts';
}
function animateSignal(now) {
  if (!playing) return;
  if (now-lastFrame>=33) {
    time += Math.min(60,now-lastFrame)*.097;
    lastFrame = now;
    drawSignal();
  }
  raf = requestAnimationFrame(animateSignal);
}
function playSignal(state) {
  playing = state;
  cancelAnimationFrame(raf);
  $('#toggle-stream').setAttribute('aria-label',state ? 'Pause signal' : 'Play signal');
  $('#toggle-stream use').setAttribute('href','assets/icons.svg#'+ (state?'pause':'play'));
  if (state) {
    lastFrame = performance.now();
    raf = requestAnimationFrame(animateSignal);
  }
}
function setChannel(value) {
  channel = value;
  pressed('[data-signal]','signal',channel);
  $('#wave').style.stroke = channel === 'ir' ? '#60d4ff' : '#f25e76';
  drawSignal();
}
$('#toggle-stream').addEventListener('click', () => playSignal(!playing));
$$('[data-signal]').forEach(b => b.addEventListener('click', () => setChannel(b.dataset.signal)));

function step(phase) {
  pressed('[data-step]', 'step', phase);
  $('.scan').dataset.phase = phase;
  $('#step-copy').textContent = {
    input: 'The input is a sample vehicle image with a fictional plate.',
    locate: 'OpenCV converts the image to grayscale and looks for a rectangular plate region.',
    read: 'Tesseract reads the isolated characters. The sample output is “DEMO 024”.'
  }[phase];
}
$$('[data-step]').forEach(button => button.addEventListener('click', () => step(button.dataset.step)));
function weather() {
  const hour = Number($('#weather-hour').value);
  const warm = Math.cos((hour-14)*Math.PI/12), night=hour<6||hour>=19;
  $('#weather-time').textContent=String(hour).padStart(2,'0')+':00';
  $('#temp').textContent = Math.round(26+warm*6)+'°C';
  $('#weather-data').textContent = Math.round(72-15*warm)+'% humidity · '+Math.round(1010-3*warm)+' hPa';
  $('.sky').classList.toggle('night',night);
  $('#sun').style.left=(8+hour*3.25)+'%';
  $('#sun').style.top=(11+Math.abs(hour-12)*3)+'%';
}
$('#weather-hour').oninput=weather;
function steer(){
  const thrust=Number($('#throttle').value), angle=Number($('#steer').value);
  $('#power').textContent=thrust+'%';
  $('#angle').textContent=angle+'°';
  $('.craft').style.transform='translate('+angle+'%, '+(18-thrust*.36)+'%) rotate('+angle+'deg)';
  $('.craft .icon').style.animationDuration=(1.17-thrust*.011)+'s';
  $('.craft .icon').style.animationPlayState=thrust?'running':'paused';
}
$('#throttle').oninput=$('#steer').oninput=steer;
let twelve=false, alarm=false;
const localTime = new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'});
const clocks = [false,true].map(hour12=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Kolkata',hour12}));
function updateClock(){
  const now=new Date();
  $('#now').textContent=localTime.format(now)+' IST';
  $('#now').dateTime=now.toISOString();
  $('#digits').textContent=clocks[+twelve].format(now);
  $('#hour-format').textContent=twelve?'Use 24-hour time':'Use 12-hour time';
  $('.digital').classList.toggle('alarm',alarm);
  $('#alarm-state').textContent=alarm?'Alarm active':'Alarm idle';
  $('#alarm').textContent=alarm?'Stop alarm':'Test alarm';
}
$('#hour-format').onclick=()=>{twelve=!twelve;updateClock()};
$('#alarm').onclick=()=>{alarm=!alarm;updateClock()};
updateClock();
setInterval(updateClock,1000);
let lidOpen=false, alertOn=false;
function updateBox(){
  $('.med').classList.toggle('open',lidOpen);
  $('.med').classList.toggle('ring',alertOn);
  $('#alert').disabled=lidOpen||alertOn;
  $('#lid').textContent=lidOpen?'Close box':'Open box';
  $('#box-status').textContent=lidOpen?'Lid open. The light sensor has cleared the alert.':alertOn?'Reminder active. Open the lid to acknowledge it.':'Box closed. Waiting for the next reminder.';
}
$('#lid').onclick=()=>{lidOpen=!lidOpen;alertOn=false;updateBox()};
$('#alert').onclick=()=>{alertOn=true; updateBox()};

function resetDemo(id){
  playSignal(false);
  const demo=$('[data-demo="'+id+'"]');
  $$('[data-demo]').forEach(el=>el.hidden=el!==demo);
  demo.scrollTop=0;
  switch(id){
    case 'glucosense':time=0;setChannel('ir');playSignal(!motion.matches);break;
    case 'vision':step('input');break;
    case 'weather':$('#weather-hour').value=14;weather();break;
    case 'hovercraft':$('#throttle').value=50;$('#steer').value=0;steer();break;
    case 'clock':twelve=false;alarm=false;updateClock();break;
    case 'reminder':lidOpen=alertOn=false;updateBox();break;
  }
}

