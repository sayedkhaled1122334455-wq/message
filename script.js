const $=id=>document.getElementById(id);
let ctx,timer,playing=false,useBox=false;
function box(){
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
  ctx.resume();
  const n=[523,659,784,659,587,698,880,698,494,587,784,587,523,659,1047,784];let i=0;
  clearInterval(timer);
  timer=setInterval(()=>{
    const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
    o.frequency.value=n[i++%n.length];
    g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);
    o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+1.3);
  },420);
}
function play(){
  playing=true;$('music').textContent='وقفي المزيكا';
  if(useBox)return box();
  $('song').play().catch(()=>{useBox=true;if(playing)box()});
}
function open_(){
  const v=$('pw').value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
  if(v!=='2082026'){
    $('msg').textContent='التاريخ مش مظبوط، جربي تاني يا چنچونتي';
    const e=$('env');e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');return;
  }
  $('lock').style.display='none';$('letter').style.display='block';play();
  for(let i=0;i<24;i++)setTimeout(()=>{
    const h=document.createElement('span');h.className='h';h.textContent='♥';h.style.left=Math.random()*95+'%';
    document.body.appendChild(h);setTimeout(()=>h.remove(),6000);
  },i*180);
}
$('open').onclick=open_;
$('pw').onkeydown=e=>{if(e.key==='Enter')open_()};
$('music').onclick=()=>{
  if(!playing)return play();
  playing=false;clearInterval(timer);$('song').pause();$('music').textContent='شغلي المزيكا';
};
