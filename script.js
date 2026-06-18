
function speakText(text){
  if(!('speechSynthesis' in window)){ alert('このブラウザは読み上げに対応していません'); return; }
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang='ja-JP';
  u.rate=0.82;
  u.pitch=1.25;
  window.speechSynthesis.speak(u);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('.speakBtn');
  if(!b) return;
  speakText(b.dataset.speak||b.textContent);
});
const loginScreen=document.getElementById('loginScreen');
const childApp=document.getElementById('childApp');
const adminApp=document.getElementById('adminApp');
const logoutBtn=document.getElementById('logoutBtn');
const childName=document.getElementById('childName');
const profileName=document.getElementById('profileName');
const adminName=document.getElementById('adminName');
let selectedRole='child';

document.querySelectorAll('.role').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.role').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');selectedRole=btn.dataset.role});
function showScreen(){const name=localStorage.getItem('moguName')||'らいおんくん';const role=localStorage.getItem('moguRole')||'child';loginScreen.classList.add('hidden');logoutBtn.classList.remove('hidden');if(role==='admin'){adminName.textContent=name;adminApp.classList.remove('hidden');childApp.classList.add('hidden')}else{profileName.textContent=name;childApp.classList.remove('hidden');adminApp.classList.add('hidden')}}
document.getElementById('loginBtn').onclick=()=>{const name=childName.value.trim()|| (selectedRole==='admin'?'先生':'らいおんくん');localStorage.setItem('moguName',name);localStorage.setItem('moguRole',selectedRole);showScreen()};
logoutBtn.onclick=()=>{localStorage.removeItem('moguName');localStorage.removeItem('moguRole');childApp.classList.add('hidden');adminApp.classList.add('hidden');logoutBtn.classList.add('hidden');loginScreen.classList.remove('hidden')};
if(localStorage.getItem('moguName')) showScreen();

function showChildPage(pageId){document.querySelectorAll('.childPage').forEach(p=>p.classList.remove('active'));document.getElementById(pageId).classList.add('active');document.querySelectorAll('.bottom .childNavBtn').forEach(b=>b.classList.toggle('active',b.dataset.page===pageId));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('.childNavBtn').forEach(btn=>btn.onclick=()=>showChildPage(btn.dataset.page));

const rows=[['☀️','あさ'],['🌞','ひる'],['🌙','よる'],['🍎','おやつ']];const faces=['😄','😐','😢'];const recordRows=document.getElementById('recordRows');
rows.forEach(([icon,label])=>{const div=document.createElement('div');div.className='r';div.innerHTML=`<span>${icon} ${label}</span>`+faces.map(f=>`<button>${f}</button>`).join('');recordRows.appendChild(div)});
document.querySelectorAll('.r button').forEach(btn=>btn.onclick=()=>{btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected')});
const cal=document.getElementById('calendar');for(let i=1;i<=31;i++){const d=document.createElement('div');d.className='day';d.textContent=[1,8,20].includes(i)?'🦁':[5,12,19,26].includes(i)?i+' ❤️':[9,28].includes(i)?'⭐':i;cal.appendChild(d)}
let points=1250;document.querySelectorAll('.answerGrid button').forEach(b=>b.onclick=()=>{if(b.dataset.answer==='にんじん'){points+=10;document.getElementById('points').textContent=points;speakText('せいかい。すごいね。10ポイントゲット'); alert('せいかい！10ポイントゲット！')}else {speakText('おしい。もういちど考えてみよう'); alert('おしい！もういちどかんがえてみよう！')}});
document.getElementById('saveRecord').onclick=()=>{speakText('きろくできたよ。えらいね');alert('きろくできたよ！えらいね！')};document.getElementById('nextQuiz').onclick=()=>{speakText('つぎへいこう');alert('つぎのもんだいはこれから追加できるよ！')};
document.getElementById('noticeBtn').onclick=()=>{speakText('おしらせ。ひとくち30回にちょうせん');alert('おしらせ：今週は「ひとくち30回」にちょうせん！')};

document.querySelectorAll('.adminNav').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.adminNav').forEach(b=>b.classList.remove('active'));document.querySelectorAll('.adminPage').forEach(p=>p.classList.remove('active'));btn.classList.add('active');document.getElementById(btn.dataset.page).classList.add('active')});
const childList=document.getElementById('childList');['まいちゃん','りんかちゃん','わかちゃん','あいみちゃん'].forEach(n=>{const li=document.createElement('li');li.textContent='👧 '+n;childList.appendChild(li)});
document.getElementById('addChild').onclick=()=>{const input=document.getElementById('newChild');if(!input.value.trim())return;const li=document.createElement('li');li.textContent='👧 '+input.value.trim();childList.appendChild(li);input.value=''};
document.querySelectorAll('.adminSave').forEach(b=>b.onclick=()=>alert('保存しました！'));
