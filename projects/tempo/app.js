const clock = document.querySelector('#clock');
const status = document.querySelector('#status');
const start = document.querySelector('#start');
const reset = document.querySelector('#reset');
const goal = document.querySelector('#goal-count');
const intention = document.querySelector('#intention');
let minutes = 25, remaining = minutes * 60, timer = null, sessions = Number(localStorage.getItem('tempo-sessions') || 0);
goal.textContent = `${sessions} / 4`;
intention.value = localStorage.getItem('tempo-intention') || '';
intention.addEventListener('input', () => localStorage.setItem('tempo-intention', intention.value));
function paint(){const min=String(Math.floor(remaining/60)).padStart(2,'0');const sec=String(remaining%60).padStart(2,'0');clock.textContent=`${min}:${sec}`;}
function stop(){clearInterval(timer);timer=null;start.textContent='Start focus';}
start.onclick=()=>{if(timer){stop();status.textContent='Paused. Come back when ready.';return;}timer=setInterval(()=>{remaining--;paint();if(remaining<=0){stop();remaining=minutes*60;paint();if(minutes===25){sessions++;localStorage.setItem('tempo-sessions',sessions);goal.textContent=`${sessions} / 4`;}status.textContent='Session complete. Take a breath.';}},1000);start.textContent='Pause';status.textContent='One small block at a time.';};
reset.onclick=()=>{stop();remaining=minutes*60;paint();status.textContent='Ready when you are.';};
document.querySelectorAll('[data-minutes]').forEach(button=>button.onclick=()=>{stop();minutes=Number(button.dataset.minutes);remaining=minutes*60;paint();document.querySelectorAll('[data-minutes]').forEach(b=>b.classList.remove('active'));button.classList.add('active');start.textContent=minutes===25?'Start focus':'Start break';status.textContent='Ready when you are.';});
paint();
