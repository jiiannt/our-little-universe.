// Ganti tanggal anniversary di sini (YYYY-MM-DD, waktu lokal).
const anniversary = '2023-02-14';
const start = new Date(anniversary + 'T00:00:00');
const select = selector => document.querySelector(selector);

function updateCounter(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let months = (today.getFullYear()-start.getFullYear())*12 + today.getMonth()-start.getMonth();
  // Tanggal 29–31 mengikuti hari terakhir bulan yang lebih pendek.
  function afterMonths(n) {
    const date = new Date(start.getFullYear(),start.getMonth()+n+1,0);
    date.setDate(Math.min(date.getDate(),start.getDate()));
    return date;
  }
  if (afterMonths(months)>today) months--;
  months = Math.max(0,months);
  select('#years').textContent = Math.floor(months/12);
  select('#months').textContent = months%12;
  select('#days').textContent = Math.max(0,Math.round((today-afterMonths(months))/86400000));
  select('#since').textContent = (today<start?'Starting ':'Since ') + start.toLocaleDateString('en-US',{dateStyle:'long'})+' ♡';
}
updateCounter();
setInterval(updateCounter,30000);

const menu = select('.menu');
function toggleMenu(open){
  select('nav').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
document.addEventListener('click',event=>toggleMenu(event.target===menu && !select('nav').classList.contains('open')));
document.addEventListener('keydown',event=>{if(event.key==='Escape') toggleMenu(false)});

const envelope = select('.envelope');
envelope.onclick = ()=>{
  const note = select('#note');
  note.hidden = !note.hidden;
  envelope.setAttribute('aria-expanded',!note.hidden);
  select('.hint').hidden = !note.hidden;
};

// Ganti pesan cinta acak di sini.
const messages = ['You’re my favorite notification ♡','My favorite place is right next to you.','I’d share my fries with you. Even the crispy ones.','You make Mondays feel like Sundays.','I miss you even when you’re in the next room.'];
select('#random').onclick = ()=>{
  const output = select('#message');
  const choices = messages.filter(message=>message!==output.textContent);
  output.textContent = choices[Math.floor(Math.random()*choices.length)] || messages[0];
};

const audio = select('audio');
const tracks = [...document.querySelectorAll('.tracks button')];
const music = select('.music');
let current = 0;
function syncPlayer(){
  tracks.forEach((track,i)=>track.setAttribute('aria-pressed',i===current && !audio.paused));
  music.setAttribute('aria-pressed',!audio.paused);
  music.setAttribute('aria-label',audio.paused?'Play music':'Pause music');
  music.textContent = audio.paused?'♫':'Ⅱ';
}
async function play(index){
  if(index===current && !audio.paused) return audio.pause();
  current=index;
  if(audio.getAttribute('src')!==tracks[index].dataset.src) audio.src=tracks[index].dataset.src;
  try { await audio.play(); }
  catch(error){ if(error.name!=='AbortError') tracks[index].title='Audio unavailable'; }
}
tracks.forEach((track,i)=>track.onclick=()=>play(i));
music.onclick=()=>play(current);
audio.onplay=audio.onpause=audio.onended=syncPlayer;
syncPlayer();

[[49,24],[94,66],[52,78]].forEach(([x,y],i)=>{
  const star=document.createElement('span');
  const heart=i%3===1;
  star.className=heart?'star pink':'star';
  star.textContent=heart?'♥':'✦';
  star.setAttribute('aria-hidden','true');
  star.style.cssText=`left:${x}%;top:${y}%;font-size:${14+i%4*5}px;animation-delay:-${i*.3}s`;
  select('.sky').append(star);
});
