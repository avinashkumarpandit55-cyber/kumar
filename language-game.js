(()=>{
'use strict';
const $=id=>document.getElementById(id);
const labels={
  english:{subtitle:'Choose a subject and complete its 50 levels.',level:'Level',score:'Score',round:'Completed',prompt:'Choose the correct answer',map:'Level map',restart:'Restart question',next:'Next level',finish:'Play again',right:'Correct!',wrong:'Try again.',end:'All 50 levels complete!',foot:'Press 1–4 or tap an answer. Your progress saves on this device.'},
  hindi:{subtitle:'अपना खेल चुनो और 50 लेवल पूरे करो।',level:'लेवल',score:'स्कोर',round:'पूरे हुए',prompt:'सही जवाब चुनो',map:'सभी लेवल',restart:'फिर से खेलो',next:'अगला लेवल',finish:'फिर खेलो',right:'सही जवाब!',wrong:'फिर से कोशिश करो।',end:'सभी 50 लेवल पूरे!',foot:'1–4 दबाओ या जवाब पर टैप करो। तुम्हारा खेल अपने आप सेव हो जाएगा।'}
};
labels.math={...labels.english,prompt:'Solve the equation and choose an answer'};
let progress={english:0,hindi:0,math:0},subject='english',level=1,locked=false,correctIndex=0,choices=[];
try{const data=JSON.parse(localStorage.getItem('languageQuest')||'{}');for(const s of Object.keys(progress))progress[s]=Math.max(0,Math.min(50,Math.floor(Number(data[s])||0)))}catch(e){}
function save(){try{localStorage.setItem('languageQuest',JSON.stringify(progress))}catch(e){}}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function number(n){return String(n)}
function labelsAndStats(){
  const l=labels[subject],done=progress[subject];
  document.documentElement.lang=subject==='hindi'?'hi':'en';
  $('english').className=subject==='english'?'active':'';
  $('hindi').className=subject==='hindi'?'active':'';
  $('math').className=subject==='math'?'active':'';
  $('english').setAttribute('aria-pressed',subject==='english');
  $('hindi').setAttribute('aria-pressed',subject==='hindi');
  $('math').setAttribute('aria-pressed',subject==='math');
  for(const [id,text] of Object.entries({subtitle:l.subtitle,levelLabel:l.level,scoreLabel:l.score,roundLabel:l.round,prompt:l.prompt,mapLabel:l.map,restart:l.restart,foot:l.foot}))$(id).textContent=text;
  $('level').textContent=number(level)+' / '+number(50);
  $('score').textContent=number(done*10);
  $('round').textContent=number(done)+' / '+number(50);
  $('progressText').textContent=number(done)+' / '+number(50);
  $('progress').style.width=done*2+'%';
  $('unlocked').textContent=number(Math.min(50,done+1))+' / '+number(50);
  $('grid').replaceChildren();
  for(let n=1;n<=50;n++){
    const b=document.createElement('button');b.textContent=number(n);
    b.disabled=n>done+1;b.className=n===level?'current':n<=done?'done':'';
    b.setAttribute('aria-label',l.level+' '+number(n));
    b.onclick=()=>{PokiBridge.stop();level=n;show();$('levelMap').open=false};$('grid').append(b);
  }
}
function show(){
  locked=false;const bank=languageBanks[subject],group=bank[Math.floor((level-1)/5)];
  const [question,right,...others]=group[(level-1)%5+1].split('|');
  $('topic').textContent=group[0];$('question').textContent=question;
  $('feedback').textContent='';$('next').hidden=true;
  choices=shuffle([right,...others]);correctIndex=choices.indexOf(right);
  $('answers').replaceChildren();
  choices.forEach((text,i)=>{
    const b=document.createElement('button');b.className='answer';
    b.textContent=number(i+1)+'. '+text;b.onclick=()=>choose(i);$('answers').append(b);
  });
  labelsAndStats();
}
function choose(i){
  if(locked||PokiBridge.isWaiting()||$('levelMap').open)return;const l=labels[subject],buttons=[...$('answers').children];
  if(!buttons[i]||buttons[i].disabled)return;
  PokiBridge.start();
  if(i!==correctIndex){buttons[i].classList.add('wrong');buttons[i].disabled=true;$('feedback').textContent=l.wrong;return}
  locked=true;buttons[i].classList.add('right');PokiBridge.stop();
  progress[subject]=Math.max(progress[subject],level);save();
  $('feedback').textContent=level===50?l.end:l.right;
  $('next').textContent=level===50?l.finish:l.next;$('next').hidden=false;
  labelsAndStats();$('next').focus();
}
function select(s){PokiBridge.stop();subject=s;level=Math.min(50,progress[s]+1);show()}
$('english').onclick=()=>select('english');$('hindi').onclick=()=>select('hindi');$('math').onclick=()=>select('math');
$('restart').onclick=()=>{PokiBridge.stop();show()};
$('next').onclick=()=>PokiBridge.continueLevel(()=>{level=level===50?1:level+1;show()});
$('levelMap').addEventListener('toggle',()=>{if($('levelMap').open)PokiBridge.stop()});
document.addEventListener('keydown',e=>{if(!e.repeat&&['1','2','3','4'].includes(e.key)){e.preventDefault();choose(Number(e.key)-1)}});
select('english');
})();
