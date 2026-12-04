/* ReadFox: live AI conversations with bounded history and local progress. */
(() => {
'use strict';
const STORAGE='readfox.dialogue.v1';
const topics={
 cafe:{title:'В кафе',icon:'☕',description:'Напитки, вкусы и разговор за столиком.',words:[['coffee','кофе'],['water','вода'],['please','пожалуйста'],['bill','счёт'],['menu','меню'],['table','стол']]},
 meet:{title:'Знакомство',icon:'👋',description:'Расскажи о себе и узнай собеседника.',words:[['name','имя'],['friend','друг'],['read','читать'],['work','работать'],['music','музыка'],['country','страна']]},
 travel:{title:'Путешествие',icon:'🚆',description:'Обсуди поездку, билеты и новые места.',words:[['ticket','билет'],['station','станция'],['train','поезд'],['hotel','отель'],['bag','сумка'],['tomorrow','завтра']]},
 daily:{title:'Каждый день',icon:'🌤️',description:'Привычки, интересы и планы на завтра.',words:[['morning','утро'],['breakfast','завтрак'],['home','дом'],['evening','вечер'],['read','читать'],['walk','гулять']]},
 personal:{title:'Мои слова',icon:'📒',description:'Живой разговор со словами из твоих текстов.',words:[['learn','учить'],['friend','друг'],['home','дом'],['read','читать'],['travel','путешествовать'],['morning','утро']]}
};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cut=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const bridge=()=>window.ReadFoxBridge||{};
const level=()=>window.ReadFoxAcademy?.getLevel?.()||'A1';
const sound=()=>window.ReadFoxSound?.play('message');
let voice=null,voiceState={supported:!!(window.SpeechRecognition||window.webkitSpeechRecognition)&&!!window.speechSynthesis&&!!window.SpeechSynthesisUtterance&&window.isSecureContext!==false,active:false,phase:'idle',interim:'',message:''};
let state={version:2,selectedTopic:'cafe',session:null},controller=null,requestNumber=0,busy=false,error='',shown=new Set(),hintShown=false;
const micIcon='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/></svg>';
function getVoice(){
 if(!voice&&window.ReadFoxDialogueVoice)voice=window.ReadFoxDialogueVoice.create({
  canListen:()=>!!state.session&&!state.session.completed&&!state.session.pending&&!busy&&!document.hidden&&!!document.querySelector('.view[data-view="dialogue"]:not(.hidden)'),
  onState:snapshot=>{voiceState=snapshot;paintVoice();},
  onTranscript:text=>{
   const s=state.session;if(!s||s.completed||s.pending||busy||!voiceState.active)return;
   text=[s.draft.trim(),text.trim()].filter(Boolean).join(' ');
   if(text.length>800){s.draft=text.slice(0,800);voice.pause('Фраза слишком длинная. Проверь первые 800 символов и отправь их.');save();render(true);return;}
   s.draft=text;send(true);
  }
 });return voice;
}
function lastReply(){return [...(state.session?.messages||[])].reverse().find(m=>m.role==='bot')?.text||'';}
function enableVoice(replay=false){
 const s=state.session;if(!s||s.pending||s.completed||busy)return;
 window.ReadFoxVoice?.stop?.();window.ReadFoxPlayback?.stop?.();
 const control=getVoice();if(!control){bridge().toast?.('Голосовой режим недоступен в этом браузере. Можно написать ответ.');return;}
 control.start(replay||voiceState.phase==='idle'?lastReply():undefined);
}
let phraseSynth=null,sayingId=0;
function sayPhrase(id){
 const m=state.session?.messages.find(x=>x.id===id),value=m?.text?.trim();if(!value)return;
 window.ReadFoxVoice?.stop?.();window.ReadFoxPlayback?.stop?.();
 sayingId=id;document.querySelectorAll('.dlg-say').forEach(b=>b.classList.toggle('is-saying',Number(b.dataset.dialogueSay)===id));
 const control=voiceState.supported?getVoice():null;
 if(control?.say){control.say(value);return;}
 // Without speech recognition there is no voice controller, so the phrase goes straight to the dialogue voice.
 try{phraseSynth=phraseSynth||window.ReadFoxDialogueAudio?.createSynthesizer()||window.speechSynthesis;const clean=window.ReadFoxDialogueAudio?.speechText?.(value)||value;const u=new SpeechSynthesisUtterance(clean);u.lang='en-US';u.rate=1;u.volume=1;u.onend=u.onerror=()=>{sayingId=0;document.querySelectorAll('.dlg-say.is-saying').forEach(b=>b.classList.remove('is-saying'));};phraseSynth.speak(u);}
 catch{sayingId=0;bridge().toast?.('Озвучка недоступна в этом браузере.');}
}
function recoverVoiceSound(){
 const s=state.session;if(!s||s.completed||busy||s.pending)return;
 pauseForTyping();const control=getVoice();if(control)control.recover(lastReply());
}
function pauseForTyping(){
 if(!voiceState.active)return;
 const s=state.session,input=document.getElementById('dialogueInput'),heard=voiceState.interim;
 if(s&&heard){s.draft=[s.draft.trim(),heard.trim()].filter(Boolean).join(' ').slice(0,800);if(input)input.value=s.draft;save();}
 voice?.pause('Микрофон на паузе. Можно исправить фразу или написать ответ.');
 syncSend();
}

let settingsOpen=false,logShown=false,followLog=true,autoScrollUntil=0,logObserver=null,seenSession='',busyShown=false;
const seen=new Set();
const fit=t=>{const n=String(t||'').length;return n<=60?'is-xl':n<=120?'is-l':n<=220?'is-m':'is-s';};
const reduceMotion=()=>!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const slidersIcon='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
const bulbIcon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.2h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>';
// The live screen follows the visual viewport, so the composer stays above the on-screen keyboard.
function fitViewport(){
 const vv=window.visualViewport,root=document.documentElement;
 if(!vv||!document.body.classList.contains('dialogue-live')){root.style.removeProperty('--dlg-vh');root.style.removeProperty('--dlg-top');return;}
 root.style.setProperty('--dlg-vh',vv.height+'px');root.style.setProperty('--dlg-top',vv.offsetTop+'px');
}
function showingDual(){return !!state.dual&&!(state.session&&!state.session.completed);}
function applyLive(){const open=!!document.querySelector('.view[data-view="dialogue"]:not(.hidden)');const dual=open&&!!state.dual&&state.dual.phase!=='picker';const on=open&&((!!state.session&&!state.session.completed)||dual);document.body.classList.toggle('dialogue-live',on);document.body.classList.toggle('dual-active',dual);fitViewport();}
function nearEnd(log){return log.scrollHeight-log.scrollTop-log.clientHeight<64;}
function jumpButton(show){const b=document.getElementById('dialogueJump');if(b)b.hidden=!show;}
function scrollToEnd(smooth=true){
 const log=document.getElementById('dialogueMessages');if(!log)return;
 followLog=true;jumpButton(false);const animate=smooth&&!reduceMotion();autoScrollUntil=animate?Date.now()+700:0;
 log.scrollTo({top:log.scrollHeight,behavior:animate?'smooth':'auto'});
}
function sizeSlides(log){log.style.setProperty('--dlg-slide',log.clientHeight+'px');}
// Follow new content only while the reader is on the last slide; scrolling back pauses auto-scroll.
function watchLog(log){
 logObserver?.disconnect();logObserver=null;if(!log)return;
 const stopAuto=()=>{autoScrollUntil=0;};log.addEventListener('wheel',stopAuto,{passive:true});log.addEventListener('touchstart',stopAuto,{passive:true});
 log.addEventListener('scroll',()=>{if(Date.now()<autoScrollUntil)return;followLog=nearEnd(log);jumpButton(!followLog);},{passive:true});
 if(!window.ResizeObserver)return;let first=true;
 logObserver=new ResizeObserver(()=>{sizeSlides(log);if(first){first=false;return;}if(followLog&&Date.now()>=autoScrollUntil)scrollToEnd(true);});
 logObserver.observe(log);if(log.firstElementChild)logObserver.observe(log.firstElementChild);
}
function settingsMarkup(s){
 const audio=window.ReadFoxDialogueAudio,a=audio?.settings()||{engine:'system',boost:'off'},system=a.engine==='system';
 const seg=(name,value,label,current,off)=>`<button type="button" class="dlg-seg" data-dialogue-${name}="${value}" aria-pressed="${current===value}" ${off?'disabled':''}>${label}</button>`;
 return `<div class="dlg-sheet${settingsOpen?' is-open':''}" id="dialogueSettings" role="region" aria-label="Настройки диалога" ${settingsOpen?'':'inert'}><div class="dlg-sheet-body"><section><div class="dlg-sheet-head"><span>Слова для разговора</span><strong>${s.used.length} / ${s.deck.length}</strong></div><div class="dialogue-words">${s.deck.map(w=>chip(w,s.used.includes(w.key))).join('')}</div></section><section class="dlg-sheet-row"><div class="dlg-setting"><span>Голос Фокса</span><div class="dlg-segmented">${seg('engine','audio','Улучшенный',a.engine,!audio?.supported)}${seg('engine','system','Системный',a.engine,false)}</div></div></section><section class="dlg-sheet-actions"><button type="button" class="dlg-action" data-dialogue-action="voice-again">↻ Прослушать ответ</button><button type="button" class="dlg-action" data-dialogue-action="theme">☾ Оформление</button><button type="button" class="dlg-action" data-dialogue-action="exit">Другая тема</button></section><p class="dlg-sheet-meta">${esc(topics[s.topic].title)} · ${esc(level())} · проверки ${s.correct} / ${s.checked}</p><p class="dlg-sheet-meta" id="dialogueVoiceInfo">${esc(voiceInfo())}</p></div></div>`;
}
// Which voice actually read the last phrase, so a wrong voice can be told apart from a stale page or a fallback.
function voiceInfo(){
 const p=window.ReadFoxDialogueAudio?.lastPlayback?.(),build=(document.querySelector('script[src*="dialogue-audio.js"]')?.src.match(/[?&]v=([\w-]+)/)||[])[1]||'—';
 const fish=v=>/^fish-audio\//.test(v||'');
 const said=!p?'Фокс ещё ничего не озвучил':p.origin==='system'?'голос устройства (выбран «Системный»)':fish(p.voice)?'Fish Audio'+(p.origin==='network'?'':' · из памяти браузера'):p.voice?'запасной голос Cloudflare'+(p.fallback?' · Fish Audio не ответил ('+p.fallback+')':''):'голос из старой памяти браузера';
 return 'Последняя фраза: '+said+' · сборка '+build;
}
function syncSettings(){
 const a=window.ReadFoxDialogueAudio?.settings();if(!a)return;
 document.querySelectorAll('#dialogueSettings [data-dialogue-engine]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.dialogueEngine===a.engine)));
}
function toggleSettings(open=!settingsOpen){
 settingsOpen=open;const sheet=document.getElementById('dialogueSettings');if(sheet){sheet.classList.toggle('is-open',open);sheet.inert=!open;}
 const info=document.getElementById('dialogueVoiceInfo');if(open&&info)info.textContent=voiceInfo();
 document.querySelector('[data-dialogue-action="settings"]')?.setAttribute('aria-expanded',String(open));
}
function headerMarkup(s){
 const pct=Math.round(s.used.length/Math.max(1,s.deck.length)*100);
 return `<header class="dlg-header"><button type="button" class="dlg-brand" data-dialogue-action="learn" aria-label="ReadFox — на главную"><svg class="brand-mark" aria-hidden="true"><use href="#i-logo"/></svg><span class="brand-name">read<b>fox</b></span></button><span class="dlg-topic-title">${esc(topics[s.topic].title)}</span><div class="dlg-mic-wrap"><button type="button" class="dlg-mic" data-dialogue-action="voice-toggle" aria-pressed="false">${micIcon}<span class="sr-only">Начать голосом</span></button><span class="dlg-mic-caption" id="dialogueVoiceTitle" aria-hidden="true"></span></div><button type="button" class="dlg-settings-btn" data-dialogue-action="settings" aria-expanded="${settingsOpen}" aria-controls="dialogueSettings" aria-label="Настройки диалога" title="Настройки диалога">${slidersIcon}</button><div class="dlg-progress" role="progressbar" aria-label="Использовано слов" aria-valuemin="0" aria-valuemax="${s.deck.length}" aria-valuenow="${s.used.length}"><span style="width:${pct}%"></span></div><span id="dialogueVoiceStatus" class="sr-only" role="status" aria-live="polite"></span>${settingsMarkup(s)}</header>`;
}
function syncSend(){
 const s=state.session,b=document.getElementById('dialogueSend');if(!b||!s)return;
 const finishing=voiceState.active&&voiceState.phase==='listening'&&!!voiceState.interim&&!s.draft.trim();
 b.disabled=busy||s.pending||!(s.draft.trim()||finishing);b.setAttribute('aria-label',finishing?'Отправить сказанную фразу':'Отправить ответ');
}
function paintVoice(){
 const chatEl=document.querySelector('#dialogueContent .dialogue-chat');if(!chatEl)return;
 const s=state.session,active=voiceState.active,phase=voiceState.phase,supported=voiceState.supported;
 chatEl.dataset.phase=phase;chatEl.classList.toggle('is-voice-active',active);
 if(sayingId&&!['starting','loading-audio','speaking'].includes(phase))sayingId=0;
 chatEl.querySelectorAll('.dlg-say').forEach(b=>b.classList.toggle('is-saying',!!sayingId&&Number(b.dataset.dialogueSay)===sayingId));
 const names={idle:'',starting:'Подключаю…',listening:'Слушаю…',thinking:'Фокс думает…',speaking:'Фокс говорит','loading-audio':'Готовлю голос',paused:'Пауза',error:'Нужна помощь'};
 const caption=document.getElementById('dialogueVoiceTitle');if(caption)caption.textContent=names[phase]||'';
 const unsupported='Распознавание недоступно. Используй Safari на iPhone или Chrome на компьютере. Можно общаться текстом.';
 const status=document.getElementById('dialogueVoiceStatus');if(status)status.textContent=voiceState.message||(!supported?unsupported:active?(phase==='listening'?'Говори по-английски. Пауза — и ответ отправится.':phase==='speaking'?'Микрофон выключен, пока говорит Фокс.':'Можно поставить разговор на паузу.'):'');
 // Routine status already shows next to the mic; the line above the composer is for pauses and problems.
 const notice=document.getElementById('dialogueVoiceNotice'),showNotice=!!voiceState.message&&['paused','error'].includes(phase);if(notice){notice.hidden=!showNotice;notice.textContent=showNotice?voiceState.message:'';}
 const interim=document.getElementById('dialogueVoiceInterim');if(interim){interim.hidden=!voiceState.interim;const said=interim.querySelector('.dlg-slide-text');said.textContent=voiceState.interim||'';said.className='dlg-slide-text '+fit(voiceState.interim);}
 const toggle=chatEl.querySelector('[data-dialogue-action="voice-toggle"]');
 if(toggle){const label=!supported?unsupported:active?'Выключить микрофон':phase==='idle'?'Начать голосом':'Продолжить голосом';toggle.disabled=!supported||(!active&&(busy||s?.pending));toggle.setAttribute('aria-pressed',String(active));toggle.querySelector('span').textContent=label;toggle.title=label;}
 const again=chatEl.querySelector('[data-dialogue-action="voice-again"]');if(again)again.disabled=!supported||busy||s?.pending||!lastReply();
 const input=document.getElementById('dialogueInput');if(input)input.placeholder=busy?'Фокс пишет…':active?(phase==='listening'?'Говори по-английски…':'Нажми, чтобы написать…'):supported?'Напиши или скажи…':'Напиши ответ…';
 syncSend();
}


function containsWord(value,key){const normalize=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' -]+/g,' ').replace(/\s+/g,' ').trim();return (' '+normalize(value)+' ').includes(' '+normalize(key)+' ');}
function sessionId(){return 'dialogue-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));}
function legacySessionId(s){let hash=2166136261;const source=JSON.stringify([s.topic,(s.deck||[]).map(w=>w.key),(s.messages||[]).slice(0,10).map(m=>[m.role,m.text])]);for(const c of source){hash^=c.charCodeAt(0);hash=Math.imul(hash,16777619);}return 'dialogue-legacy-'+(hash>>>0).toString(16);}
function updateUsed(s){const text=[...(s.memory||[]).filter(m=>m.role==='user').map(m=>m.content),...s.messages.filter(m=>m.role==='user').map(m=>m.text)];for(const w of s.deck)if(!s.used.includes(w.key)&&text.some(t=>containsWord(t,w.key)))s.used.push(w.key);}
function isComplete(s){return s.deck.length>0&&s.deck.every(w=>s.used.includes(w.key));}
function complete(s,play=false){
 if(!isComplete(s))return;if(voiceState.active)voice?.stop();const wasComplete=s.completed;s.id=s.id||sessionId();s.completed=true;s.pending=false;s.hint='';error='';applyLive();
 if(controller){requestNumber++;controller.abort();controller=null;busy=false;}
 save();const xp=window.ReadFoxAcademy?.awardDialogue?.(s.id,s.deck.length);if(Number.isFinite(xp)){s.rewardXp=xp;save();}
 if(play&&!wasComplete)window.ReadFoxSound?.play('complete');
}
function completedMarkup(s){return '<section class="dialogue-completion"><div class="dialogue-completion-trophy" aria-hidden="true">🏆</div><span class="dialogue-kicker">ДИАЛОГ ЗАВЕРШЁН</span><h1>Все слова — в разговоре!</h1><p>Ты использовал весь набор в своих репликах. Слова уже засчитаны — повторять их не нужно.</p><div class="dialogue-completion-stats"><div><strong>+'+(s.rewardXp||0)+' XP</strong><span>Награда за беседу</span></div><div><strong>'+s.used.length+' / '+s.deck.length+'</strong><span>Слов использовано</span></div><div><strong>'+s.turns+'</strong><span>Твоих реплик</span></div></div><div class="dialogue-words">'+s.deck.map(w=>'<div class="dialogue-word is-used"><strong>'+esc(w.key)+'</strong><span>'+esc(w.translation)+'</span></div>').join('')+'</div><div class="dialogue-completion-actions"><button class="dialogue-primary" data-dialogue-action="topics">Новый диалог →</button><button class="dialogue-link" data-dialogue-action="learn">К обучению</button></div><details class="dialogue-completed-history"><summary>Посмотреть переписку</summary>'+s.messages.map(m=>'<div class="dialogue-message is-'+m.role+'"><div class="dialogue-bubble"><span class="dialogue-sender">'+(m.role==='bot'?'Фокс · ИИ':m.role==='user'?'Ты':'Подсказка')+'</span><p>'+esc(m.text)+'</p>'+(m.ru?'<p class="dialogue-translation">'+esc(m.ru)+'</p>':'')+'</div></div>').join('')+'</details></section>';}
function compactMemory(entries){
 const unique=new Map();for(const m of Array.isArray(entries)?entries:[]){if(!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string')continue;const content=m.content.slice(0,350);unique.set(m.role+'\n'+content,{role:m.role,content});}
 const all=[...unique.values()];return all.length>32?[...all.slice(0,8),...all.slice(-24)]:all;
}
function requestContext(s){
 const turns=s.messages.filter(m=>m.role==='bot'||m.role==='user');let begin=turns.length,chars=0;
 while(begin>0&&turns.length-begin<39&&chars+turns[begin-1].text.length<=18000){begin--;chars+=turns[begin].text.length;}
 const asMessage=m=>({role:m.role==='bot'?'assistant':'user',content:m.text,check:!!m.check,targetWord:m.targetWord||''});
 return {memory:compactMemory([...(s.memory||[]),...turns.slice(0,begin).map(asMessage)]),messages:turns.slice(begin).map(asMessage)};
}
function insertWord(word){
 pauseForTyping();const input=document.getElementById('dialogueInput'),s=state.session;if(!s){bridge().speak?.(word);return;}if(!input||input.disabled)return;
 const start=input.selectionStart??input.value.length,end=input.selectionEnd??start,before=input.value.slice(0,start),after=input.value.slice(end);
 const left=before&&!/[\s(\[]$/.test(before)?' ':'',right=!after||/^[\w]/.test(after)?' ':'';
 const inserted=left+word+right;if(before.length+inserted.length+after.length>800){bridge().toast?.('В сообщении можно использовать до 800 символов.');return;}
 input.setRangeText(inserted,start,end,'end');input.focus({preventScroll:true});input.dispatchEvent(new Event('input',{bubbles:true}));
}
function cleanDual(raw){
 const api=window.ReadFoxDialogueScripts;
 if(!api||!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const scene=api.script(raw.topic);
 if(!scene)return null;
 const ids=scene.characters.map(c=>c.id);
 const phase=raw.phase==='listen'?'picker':raw.phase==='picker'||raw.phase==='done'||raw.phase==='play'?raw.phase:'play';
 const role=ids.indexOf(raw.role)>=0?raw.role:'';
 if(phase!=='picker'&&!role)return null;
 const max=scene.lines.length,notes=[],source=Array.isArray(raw.notes)?raw.notes:[];
 for(let i=0;i<max&&i<source.length;i++){
  const item=source[i];
  if(!item||typeof item!=='object'||typeof item.heard!=='string'||!item.heard.trim())notes.push(null);
  else{
   const kind=item.kind==='ok'||item.kind==='almost'||item.kind==='miss'?item.kind:(item.close?'ok':'miss');
   const marks=Array.isArray(item.marks)?item.marks.filter(value=>typeof value==='boolean').slice(0,40):[];
   notes.push({heard:item.heard.slice(0,300),close:!!item.close,kind,marks});
  }
 }
 return {phase,topic:raw.topic,role,index:Math.max(0,Math.min(max,Math.floor(Number(raw.index)||0))),slow:!!raw.slow,memory:!!raw.memory,reveal:Math.max(0,Math.min(40,Math.floor(Number(raw.reveal)||0))),notes};
}
function knownTopic(id){return typeof id==='string'&&Object.prototype.hasOwnProperty.call(topics,id);}
function clean(input){
 const result={version:2,selectedTopic:knownTopic(input?.selectedTopic)?input.selectedTopic:'cafe',session:null,dual:cleanDual(input&&input.dual)};
 if(input?.version!==2||!input.session||!knownTopic(input.session.topic))return result;
 const s=input.session;
 const deck=(Array.isArray(s.deck)?s.deck:[]).slice(0,8).filter(w=>w&&/^[a-z][a-z' -]{0,45}$/i.test(w.key)&&typeof w.translation==='string').map(w=>({key:w.key,translation:cut(w.translation,160),personal:!!w.personal}));
 if(!deck.length)return result;
 const messages=(Array.isArray(s.messages)?s.messages:[]).slice(-80).filter(m=>m&&['bot','user','note'].includes(m.role)).map((m,i)=>({id:i+1,role:m.role,text:cut(m.text,1600),ru:cut(m.ru,1600),check:!!m.check,targetWord:cut(m.targetWord,46),spoken:!!m.spoken}));
 result.session={id:/^dialogue-[a-z0-9-]{1,90}$/i.test(s.id||'')?s.id:legacySessionId(s),completed:!!s.completed,rewardXp:0,topic:s.topic,deck,messages,memory:compactMemory(s.memory),nextId:messages.length+1,draft:cut(s.draft,800),hint:cut(s.hint,500),pending:!!s.pending,turns:Math.min(10000,Math.max(0,Number(s.turns)||0)),checked:Math.max(0,Number(s.checked)||0),correct:Math.max(0,Number(s.correct)||0),used:Array.isArray(s.used)?s.used.filter(k=>deck.some(w=>w.key===k)):[]};
 return result;
}
try{state=clean(JSON.parse(localStorage.getItem(STORAGE)||'null'));}catch{}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(state));}catch{error='Не удалось сохранить разговор в браузере. Экспортируй прогресс в профиле.';}}
function deckFor(id){
 const saved=(bridge().getWords?.()||[]).filter(w=>w.status!=='known').concat((bridge().getWords?.()||[]).filter(w=>w.status==='known')).filter(w=>/^[a-z][a-z' -]{0,45}$/i.test(w.key)&&w.translation);
 const common=topics[id].words.map(([key,translation])=>({key,translation}));
 const source=id==='personal'?[...saved.map(w=>({...w,personal:true})),...common]:[...common.slice(0,4),...saved.slice(0,2).map(w=>({...w,personal:true})),...common.slice(4)];
 return [...new Map(source.map(w=>[w.key,{key:w.key,translation:cut(w.translation,160),personal:!!w.personal}])).values()].slice(0,6);
}
function add(role,text,extra={}){const s=state.session;s.messages.push({id:s.nextId++,role,text,...extra});if(s.messages.length>80){const removed=s.messages.slice(0,-80).filter(m=>m.role==='user'||m.role==='bot').map(m=>({role:m.role==='bot'?'assistant':'user',content:m.text}));s.memory=compactMemory([...(s.memory||[]),...removed]);s.messages=s.messages.slice(-80);}}
function start(){stop();state.session={id:sessionId(),completed:false,rewardXp:0,topic:state.selectedTopic,deck:deckFor(state.selectedTopic),messages:[],memory:[],nextId:1,draft:'',hint:'',pending:true,turns:0,checked:0,correct:0,used:[]};shown.clear();hintShown=false;error='';save();requestReply();}
function stop(){voice?.stop();dualAuto=false;dualCoach=null;dualPreview='';dualSpoken=-1;dualTapIndex=-1;dualReadPlaying=false;dualReadPaused=true;dualStopAudio();settingsOpen=false;logShown=false;applyLive();requestNumber++;controller?.abort();controller=null;busy=false;save();}
async function requestReply(){
 const s=state.session;if(!s||busy||!s.pending||s.completed)return;
 if(voiceState.active)voice?.waiting();let spokenReply='';
 const id=++requestNumber;controller=new AbortController();const activeController=controller;
 const timer=setTimeout(()=>activeController.abort(),60000);busy=true;error='';hintShown=false;render(true);
 try{
  const response=await fetch(window.READFOX_CONFIG?.dialogueEndpoint||'https://readfox.gemerpc.workers.dev/dialogue',{method:'POST',headers:{'Content-Type':'application/json'},signal:activeController.signal,body:JSON.stringify({topic:s.topic,mode:[...s.messages].reverse().find(m=>m.role==='user')?.spoken?'voice':'text',level:level(),words:s.deck,usedWords:s.used,turnCount:s.turns+(s.messages.some(m=>m.role==='user')?1:0),...requestContext(s)})});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'ИИ сейчас недоступен. Попробуй снова.');
  if(data.completed){if(id!==requestNumber||state.session!==s)return;updateUsed(s);if(isComplete(s)){s.turns++;complete(s,true);render(true);return;}throw new Error('Не удалось сверить прогресс слов. Попробуй снова.');}
  if(typeof data.reply!=='string'||typeof data.translation!=='string'||!['openrouter-ai','cloudflare-workers-ai'].includes(data.source))throw new Error('ИИ вернул неполный ответ. Попробуй снова.');
  if(id!==requestNumber||state.session!==s)return;
  const lastUser=[...s.messages].reverse().find(m=>m.role==='user');
  if(lastUser){s.turns++;updateUsed(s);}
  if(data.correction)add('note',cut(data.correction,1000));
  if(data.evaluatedWord&&['correct','retry'].includes(data.assessment)){s.checked++;if(data.assessment==='correct')s.correct++;add('note',data.assessment==='correct'?'✓ Проверка пройдена — смысл понятен.':'Повторим это слово ещё раз в разговоре.');}
  add('bot',cut(data.reply,1600),{ru:cut(data.translation,1600),check:!!data.check,targetWord:cut(data.targetWord,46)});s.hint=cut(data.hint,500);s.pending=false;spokenReply=cut(data.reply,1600);save();if(!voiceState.active)sound();
  if(data.evaluatedWord&&data.assessment==='correct'&&s.deck.some(w=>w.key===data.evaluatedWord)&&bridge().getWords?.().some(w=>w.key===data.evaluatedWord))bridge().reviewWord?.(data.evaluatedWord,true);
 }catch(e){if(id===requestNumber&&state.session===s){error=e.name==='AbortError'?'ИИ отвечает слишком долго. Нажми «Повторить» — твоя реплика сохранена.':e.message;if(voiceState.active)voice?.pause('Ответ ИИ задержался. Нажми «Повторить запрос», затем продолжи голосом.');save();}}
 finally{clearTimeout(timer);if(id===requestNumber){busy=false;controller=null;render(true);if(spokenReply&&voiceState.active&&!s.completed&&state.session===s)void voice?.speak(spokenReply);}}
}
function send(spoken=false){if(!spoken&&voiceState.active)pauseForTyping();followLog=true;const s=state.session;if(!s||busy||s.pending||s.completed||!s.draft.trim())return;add('user',s.draft.trim(),{spoken:!!spoken});s.draft='';updateUsed(s);if(isComplete(s)){s.turns++;complete(s,true);render(true);return;}s.pending=true;save();requestReply();}
function chip(w,used=false){return `<button type="button" class="dialogue-word ${used?'is-used':''}" data-dialogue-insert="${esc(w.key)}"><strong>${esc(w.key)}</strong><span>${esc(w.translation)}</span>${w.personal?'<small title="Из твоего словаря">●</small>':''}</button>`;}
function setup(){const t=topics[state.selectedTopic],deck=deckFor(state.selectedTopic);return `<div class="dialogue-intro"><div class="dialogue-kicker">ГОЛОСОВОЙ РАЗГОВОР С ИИ</div><h1>Диалог с Фоксом</h1><p>Говори по-английски и слушай ответы Фокса. Живой разговор, знакомые слова и помощь с грамматикой.</p></div><div class="dialogue-setup"><div class="dialogue-topic-grid" role="group" aria-label="Тема разговора">${Object.entries(topics).map(([id,t])=>`<button class="dialogue-topic ${id===state.selectedTopic?'is-selected':''}" data-dialogue-topic="${id}" aria-pressed="${id===state.selectedTopic}"><span class="dialogue-topic-icon">${t.icon}</span><strong>${t.title}</strong><small>${t.description}</small></button>`).join('')}</div><div class="dialogue-preview"><div class="dialogue-preview-top"><span class="dialogue-avatar">🦊</span><div><span class="dialogue-kicker">ТВОЙ ИИ-СОБЕСЕДНИК</span><h2>Фокс готов к разговору</h2></div><span class="dialogue-level">${esc(level())}</span></div><p>«${t.title}»: скажи свою реплику — Фокс ответит голосом. Используй все шесть слов и получи награду. Переписываться тоже можно.</p><div class="dialogue-words">${deck.map(w=>chip(w)).join('')}</div><div class="dialogue-start-row"><button class="dialogue-primary dialogue-start" data-dialogue-action="start">Свободный разговор с Фоксом</button><button type="button" class="dialogue-primary dialogue-dual-start" data-dialogue-action="dual">Диалог по ролям</button></div><p class="dialogue-local-note">В следующем окне включи микрофон. Нужен интернет; ИИ получает текст беседы и выбранные слова.</p></div></div>`;}
function chat(){
 const s=state.session,disabled=busy||s.pending,latest=[...s.messages].reverse().find(m=>m.role==='bot')?.id;
 // Notes (corrections, checks) arrive with the next reply and are shown on its screen.
 const groups=[];let notes=[];
 for(const m of s.messages){if(m.role==='note'){notes.push(m);continue;}groups.push({m,notes});notes=[];}
 const noteHtml=list=>list.map(n=>`<p class="dlg-slide-note">${esc(n.text)}</p>`).join('');
 const tail=noteHtml(notes)+(busy?`<div class="dlg-slide-tail${busyShown?'':' is-new'}" role="status"><span class="dlg-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Фокс думает…</span></div>`:'')+(!busy&&(s.pending||error)?`<div class="dlg-slide-tail dialogue-ai-error" role="status"><p>${esc(error||'Реплика сохранена. Продолжим разговор?')}</p>${s.pending?'<button type="button" class="dlg-retry" data-dialogue-action="retry">Повторить</button>':''}</div>`:'');
 const slide=({m,notes},last)=>`<section class="dlg-slide is-${m.role}${m.id===latest?' is-latest':''}${seen.has(m.id)?'':' is-new'}">${last&&groups.length>1?'<span class="dlg-history-hint" aria-hidden="true" title="Листай вверх, чтобы перечитать разговор"></span>':''}${noteHtml(notes)}<span class="dlg-slide-who">${m.role==='bot'?(m.check?'Фокс · проверка':'Фокс'):'Ты'}${m.role==='bot'?'<i class="dlg-speaking" aria-hidden="true"><b></b><b></b><b></b></i>':''}</span><p class="dlg-slide-text ${fit(m.text)}" lang="en"><button type="button" class="dlg-say" data-dialogue-say="${m.id}" title="Нажми, чтобы послушать">${esc(m.text)}</button></p>${m.ru?`<button type="button" class="dialogue-translate" data-dialogue-translate="${m.id}" aria-expanded="${shown.has(m.id)}">${shown.has(m.id)?'Скрыть перевод':'Перевод'}</button>${shown.has(m.id)?`<p class="dialogue-translation">${esc(m.ru)}</p>`:''}`:''}${last?tail:''}</section>`;
 const slides=groups.length?groups.map((g,i)=>slide(g,i===groups.length-1)).join(''):tail?`<section class="dlg-slide">${tail}</section>`:'';
 return `<div class="dialogue-chat is-live">${headerMarkup(s)}<div class="dialogue-messages" id="dialogueMessages" role="log" aria-live="polite" aria-label="Разговор с Фоксом"><div class="dlg-thread">${slides}<section id="dialogueVoiceInterim" class="dlg-slide is-user dlg-interim" hidden><span class="dlg-slide-who">Ты</span><p class="dlg-slide-text" lang="en"></p></section></div></div><div class="dialogue-composer-wrap"><button type="button" class="dlg-jump" id="dialogueJump" data-dialogue-action="jump" aria-label="К последней реплике" hidden>↓</button><p id="dialogueVoiceNotice" class="dlg-notice" role="status" hidden></p>${hintShown&&s.hint?`<div class="dialogue-ai-hint" lang="en">Например: ${esc(s.hint)}</div>`:''}<form id="dialogueForm" class="dialogue-composer"><button type="button" class="dlg-hint-btn" data-dialogue-action="hint" aria-pressed="${hintShown}" aria-label="${hintShown?'Скрыть пример':'Подсказка'}" title="${hintShown?'Скрыть пример':'Подсказка'}" ${!s.hint||disabled?'disabled':''}>${bulbIcon}</button><label class="sr-only" for="dialogueInput">Твой ответ</label><input id="dialogueInput" value="${esc(s.draft)}" placeholder="${busy?'Фокс пишет…':'Напиши ответ…'}" maxlength="800" autocomplete="off" enterkeyhint="send" ${disabled?'disabled':''}><button id="dialogueSend" type="submit" aria-label="Отправить ответ" ${disabled||!s.draft.trim()?'disabled':''}>↑</button></form></div></div>`;
}

let dualSynthInstance=null,dualRec=null,dualToken=0,dualListening=false,dualNotice='',dualAuto=false,dualTimer=null,dualCoach=null,dualSpeaking=false,dualStreak=0,dualGlowIndex=-1,dualReadPaused=true,dualReadPlaying=false,dualAudioCtx=null,dualGain=null,dualRouted=false,dualPreview='',dualSpoken=-1,dualSpeakTimer=null,dualVoicesHooked=false,dualEl=null,dualSilent='',dualHeld=false,dualTapIndex=-1;
const dualClips=new Map();
const COACH_INTRO='Почти! Вот это слово немного не похоже';
const COACH_PRAISE='Отлично, теперь похоже!';
function dualScene(){return window.ReadFoxDialogueScripts?.script(state.dual?.topic||state.selectedTopic)||null;}
function dualSynth(){if(!dualSynthInstance)dualSynthInstance=window.ReadFoxDialogueAudio?.createSynthesizer()||window.speechSynthesis;return dualSynthInstance;}
function dualRate(){return state.dual?.slow?0.75:1;}
function dualUnlock(){const synth=dualSynth();if(synth&&synth.prepare)synth.prepare();}
function dualCanListen(){return !!(window.SpeechRecognition||window.webkitSpeechRecognition)&&window.isSecureContext!==false;}
function dualLine(){const scene=dualScene();if(!state.dual||!scene)return null;return scene.lines[state.dual.index]||null;}
function dualName(id){if(state.dual?.topic==='cafe' && (id==='tommy'||id==='hailey'))return id==='tommy'?'Посетитель':'Бариста';const people=window.ReadFoxDialogueScripts?.characters||[];for(let i=0;i<people.length;i++)if(people[i].id===id)return people[i].name;return id||'';}
function dualClearTimer(){if(dualTimer){clearTimeout(dualTimer);dualTimer=null;}}
function dualClearSpeakTimer(){if(dualSpeakTimer){clearTimeout(dualSpeakTimer);dualSpeakTimer=null;}}
function dualStopAudio(){
 dualToken++;dualListening=false;dualClearTimer();dualClearSpeakTimer();const rec=dualRec;dualRec=null;
 if(rec){rec.onresult=rec.onerror=rec.onend=null;try{rec.abort();}catch(_){ }if(rec.micId&&window.ReadFoxAudioLifecycle){window.ReadFoxAudioLifecycle.micEvent(rec.micId,'audio-ended');window.ReadFoxAudioLifecycle.endMic(rec.micId,{reason:'dual-stop'});}}
 dualHaltOutput();
 // Keep the unlocked player. cancel() without the flag suspends the audio graph, and iOS will not resume it after the mic.
 try{if(dualSynthInstance)dualSynthInstance.cancel(true);}catch(_){}
 try{window.speechSynthesis?.cancel?.();}catch(_){}
}
function dualStopAuto(){dualAuto=false;dualStopAudio();render();}
function dualSpeak(text,onend,rate,lang,pitch){
 const token=++dualToken,value=String(text||'').trim();if(!value){if(onend)onend();return;}
 const rec=dualRec;dualRec=null;dualListening=false;
 if(rec){rec.onresult=rec.onerror=rec.onend=null;try{rec.abort();}catch(_){ }if(rec.micId&&window.ReadFoxAudioLifecycle){window.ReadFoxAudioLifecycle.micEvent(rec.micId,'audio-ended');window.ReadFoxAudioLifecycle.endMic(rec.micId,{reason:'dual-playback'});}}
 const wait=window.ReadFoxAudioLifecycle?.waitForMicrophones?.();
 Promise.resolve(wait).then(()=>{
  if(token!==dualToken)return;
  const synth=dualSynth();
  const utterance=new SpeechSynthesisUtterance(value);
  utterance.lang=lang||'en-US';utterance.rate=rate||dualRate();utterance.pitch=pitch||1;
  dualSpeaking=true;
  utterance.onend=utterance.onerror=()=>{if(token!==dualToken)return;dualSpeaking=false;if(onend)onend();};
  try{synth.speak(utterance);}catch(_){if(token===dualToken){dualSpeaking=false;if(onend)onend();}}
 });
}
function openDual(){
 if(state.session||!dualScene()){bridge().toast?.('Для этой темы пока нет двойного диалога.');return;}
 window.ReadFoxVoice?.stop?.();voice?.stop();dualAuto=false;dualCoach=null;dualPreview='';dualSpoken=-1;dualTapIndex=-1;dualReadPlaying=false;dualReadPaused=true;dualStopAudio();dualStreak=0;dualGlowIndex=-1;dualNotice='';
 state.dual={phase:'picker',topic:state.selectedTopic,role:'',index:0,slow:!!state.dual?.slow,memory:!!state.dual?.memory,reveal:0,notes:[]};
 save();render();
}
function dualBegin(){
 const scene=dualScene();if(!state.dual||!scene||!state.dual.role)return;
 window.ReadFoxVoice?.stop?.();voice?.stop();dualCoach=null;dualPreview='';dualSpoken=-1;dualTapIndex=-1;dualReadPlaying=false;dualReadPaused=true;dualStopAudio();dualStreak=0;dualGlowIndex=-1;
 state.dual.phase='play';state.dual.index=0;state.dual.reveal=0;state.dual.notes=[];dualNotice='';
 save();dualUnlockOutput();dualUnlock();render();
 if(dualLine()&&dualLine().speaker!==state.dual.role)dualPlayPartner();
}
function dualPlayPartner(){
 const line=dualLine();if(!line||!state.dual||line.speaker===state.dual.role)return;
 const spoken=line.en,speaker=line.speaker;
 const go=()=>{
  if(!state.dual||state.dual.phase!=='play')return;
  const current=dualLine();if(!current||current.en!==spoken||current.speaker===state.dual.role)return;
  dualPlayCloud(spoken,speaker,()=>{if(state.dual&&state.dual.phase==='play'&&dualLine()&&dualLine().en===spoken&&dualLine().speaker!==state.dual.role)dualAdvance();},()=>{if(!state.dual||dualLine()?.en!==spoken)return;dualTapIndex=state.dual.index;render();});
 };
 const wait=window.ReadFoxAudioLifecycle?.waitForMicrophones?.();
 if(wait&&typeof wait.then==='function')wait.then(()=>{dualResumeOutput();go();});
 else{dualResumeOutput();go();}
}
function dualAutoKick(){
 if(!dualAuto||!state.dual||state.dual.phase!=='play')return;
 const line=dualLine();if(!line)return;
 if(line.speaker!==state.dual.role){dualPlayPartner();return;}
 if(dualCanListen()){dualListen(true);return;}
 dualSpeak(line.en,()=>{if(dualAuto&&state.dual&&state.dual.phase==='play'&&dualLine()&&dualLine().speaker===state.dual.role)dualFinishTurn('',false);});
}
function dualAdvance(){
 const scene=dualScene();if(!state.dual||!scene)return;
 state.dual.reveal=0;state.dual.index+=1;
 if(state.dual.index>=scene.lines.length){dualAuto=false;dualClearTimer();state.dual.phase='done';state.dual.index=scene.lines.length;save();render();return;}
 save();render();
 if(dualAuto)dualAutoKick();
 else{const line=scene.lines[state.dual.index];if(line&&line.speaker!==state.dual.role)dualPlayPartner();}
}
function dualMotionOk(){return !(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);}
function dualDing(){
 if(dualListening||dualSpeaking)return;
 if(window.ReadFoxSound&&window.ReadFoxSound.isEnabled&&!window.ReadFoxSound.isEnabled())return;
 if((window.ReadFoxAudioLifecycle?.snapshot().activeRecognizers||0)>0)return;
 try{
  const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
  dualAudioCtx=dualAudioCtx||new AudioCtx();
  const ctx=dualAudioCtx;if(ctx.state==='suspended')void ctx.resume().catch(()=>{});
  const start=ctx.currentTime+.02,osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type='sine';osc.frequency.value=880;
  gain.gain.value=.03;
  osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+.16);
 }catch(_){}
}
function dualCelebrate(index,then){
 dualGlowIndex=dualMotionOk()?index:-1;render();dualDing();
 setTimeout(()=>{dualGlowIndex=-1;if(then)then();},dualMotionOk()?200:0);
}
function dualFinishTurn(heard,fromSpeech){
 const line=dualLine();if(!state.dual||state.dual.phase!=='play'||!line||line.speaker!==state.dual.role)return;
 if(!fromSpeech){dualAdvance();return;}
 const heardText=String(heard||'').trim();
 const kind=window.ReadFoxDialogueScripts?.lineKind?.(line.en,heardText)||'miss';
 const cmp=window.ReadFoxDialogueScripts?.compareWords?.(line.en,heardText);
 const marks=(window.ReadFoxDialogueScripts?.wordMarks?.(line.en,heardText)||[]).map(item=>!!item.ok);
 const mismatches=cmp&&cmp.mismatches||[];
 if(!state.dual.notes)state.dual.notes=[];
 state.dual.notes[state.dual.index]={heard:heardText.slice(0,300),close:kind==='ok',kind,marks};
 dualStreak=window.ReadFoxDialogueScripts?.nextStreak?.(dualStreak,kind)||0;
 if(kind==='ok'){dualCelebrate(state.dual.index,()=>{if(state.dual&&state.dual.phase==='play'&&!dualCoach)dualAdvance();});return;}
 if(kind==='almost'){dualBeginCoach(mismatches);return;}
 dualAdvance();
}
function dualHint(){
 const line=dualLine();if(!state.dual||!line||line.speaker!==state.dual.role)return;
 dualUnlock();
 const resume=()=>{if(dualAuto&&state.dual&&state.dual.phase==='play'&&dualLine()&&dualLine().speaker===state.dual.role&&!dualListening)dualAutoKick();};
 if(state.dual.memory){
  const part=window.ReadFoxDialogueScripts.reveal(line.en,(state.dual.reveal||0)+1);
  state.dual.reveal=part.count;save();render();
  if(part.text)dualSpeak(part.text,resume);else resume();
 }else dualSpeak(line.en,resume);
}
function dualListen(auto){
 if(!state.dual||dualListening||!dualCanListen())return;
 const line=dualLine();if(!line||line.speaker!==state.dual.role)return;
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
 dualUnlockOutput();dualStopAudio();dualListening=true;dualNotice='';render();
 const rec=new Rec();dualRec=rec;rec.lang='en-US';rec.interimResults=true;rec.continuous=false;
 const life=window.ReadFoxAudioLifecycle;rec.micId=life?.beginMic('dual');
 let said='';
 const finish=(text,hold)=>{
  if(!dualListening)return;dualListening=false;dualClearTimer();
  rec.onresult=rec.onerror=rec.onend=null;dualRec=null;
  try{rec.abort();}catch(_){ }
  if(rec.micId&&life){life.micEvent(rec.micId,'audio-ended');life.endMic(rec.micId,{reason:'dual-listen'});}
  if(hold){if(auto&&dualAuto){const spoken=dualLine();if(spoken)dualSpeak(spoken.en,()=>{if(dualAuto&&dualLine()&&dualLine().speaker===spoken.speaker&&dualLine().en===spoken.en)dualFinishTurn('',false);});return;}dualNotice=text;render();return;}
  dualFinishTurn(text,true);
 };
 if(auto)dualTimer=setTimeout(()=>{if(dualListening)finish(said,false);},9000);
 rec.onstart=()=>{life?.micEvent(rec.micId,'started');};
 rec.onresult=event=>{
  said='';let final=false;
  for(let i=0;i<event.results.length;i++){said+=event.results[i][0].transcript;if(event.results[i].isFinal)final=true;}
  const live=document.getElementById('dualInterim');if(live)live.textContent=said;
  if(final)finish(said,false);
 };
 rec.onerror=event=>{
  const code=event&&event.error;
  if(code==='not-allowed'||code==='service-not-allowed')finish('Нужен доступ к микрофону. Можно нажать «Пропустить».',true);
  else finish(said,false);
 };
 rec.onend=()=>{if(dualListening)finish(said,false);};
 const armMic=()=>{
  const native=window.speechSynthesis;
  if(native&&(native.speaking||native.pending)){setTimeout(armMic,40);return;}
  if(dualEl&&!dualEl.paused&&dualEl.src&&dualEl.src!==dualSilent){setTimeout(armMic,40);return;}
  dualSession('play-and-record');
  try{rec.start();}catch(_){finish('Не удалось включить микрофон. Можно нажать «Пропустить».',true);}
 };
 armMic();
}
function dualRestart(swap){
 const scene=dualScene();if(!state.dual||!scene)return;
 window.ReadFoxVoice?.stop?.();voice?.stop();dualAuto=false;dualCoach=null;dualPreview='';dualSpoken=-1;dualTapIndex=-1;dualReadPlaying=false;dualReadPaused=true;dualStopAudio();dualStreak=0;dualGlowIndex=-1;
 if(swap){const ids=scene.characters.map(c=>c.id);state.dual.role=ids[0]===state.dual.role?ids[1]:ids[0];}
 state.dual.phase='play';state.dual.index=0;state.dual.reveal=0;state.dual.notes=[];dualNotice='';
 save();dualUnlockOutput();dualUnlock();render();
 if(dualLine()&&dualLine().speaker!==state.dual.role)dualPlayPartner();
}
function dualCovers(token,normalized){
 const cmp=window.ReadFoxDialogueScripts?.compareWords?.(normalized,token);
 return !!(cmp&&cmp.total&&cmp.mismatches.length===0);
}
function dualSurface(line,normalized){
 const re=/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;let match;
 while((match=re.exec(String(line||''))))if(dualCovers(match[0],normalized))return match[0];
 return normalized||'';
}
function dualWords(text,soft,marks){
 const re=/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;let html='',last=0,match,n=0;const mark=String(soft||'').toLowerCase();
 while((match=re.exec(text))){
  html+=esc(text.slice(last,match.index));
  const status=marks&&n<marks.length?(marks[n]?'ok':'bad'):'';
  const hit=!status&&!!mark&&dualCovers(match[0],mark);
  const label=esc(match[0])+(status==='ok'?', совпало':status==='bad'?', не похоже':'');
  html+='<span class="dual-token'+(status?' is-'+status:'')+'"><button type="button" class="dual-word'+(status?' is-'+status:'')+(hit?' is-soft':'')+'" data-dual-word="'+esc(match[0])+'" aria-label="'+label+'">'+esc(match[0])+'</button>';
  if(status==='ok')html+='<span class="dual-token-sign" aria-hidden="true">✓</span>';
  if(status==='bad')html+='<span class="dual-token-sign" aria-hidden="true">!</span><button type="button" class="dual-say-one" data-dual-action="say-one" data-dual-one="'+esc(match[0])+'">Повторить только это слово</button>';
  html+='</span>';
  last=match.index+match[0].length;n++;
 }
 return html+esc(text.slice(last));
}
function dualStreakHtml(){
 const n=dualStreak>0?dualStreak:0,width=Math.min(100,n*20);
 return '<span class="dual-streak" aria-label="Фраз подряд без ошибок: '+n+'"><span class="dual-streak-count" aria-hidden="true">🔥 '+n+'</span><span class="dual-streak-label">подряд</span><span class="dual-streak-bar" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="'+Math.min(5,n)+'"><span style="width:'+width+'%"></span></span></span>';
}
function dualVoiceName(speaker){return speaker==='hailey'?'hailey':'tommy';}
function dualMakeSilent(){
 const bytes=new ArrayBuffer(44),view=new DataView(bytes);
 const write=(at,text)=>{for(let i=0;i<text.length;i++)view.setUint8(at+i,text.charCodeAt(i));};
 write(0,'RIFF');view.setUint32(4,36,true);write(8,'WAVE');write(12,'fmt ');
 view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
 view.setUint32(24,8000,true);view.setUint32(28,16000,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
 write(36,'data');view.setUint32(40,0,true);
 return URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
}
function dualLevel(){return 1;}
function dualSession(type){try{window.ReadFoxAudioLifecycle?.setAudioSession?.(type);}catch(_){}}
function dualMicOpen(){const life=window.ReadFoxAudioLifecycle;return !!(life&&life.snapshot&&life.snapshot().activeRecognizers>0);}
function dualWhenQuiet(fn){
 try{window.ReadFoxAudioLifecycle?.releaseStreams?.();}catch(_){}
 const life=window.ReadFoxAudioLifecycle;
 const wait=life&&life.waitForMicrophones&&life.waitForMicrophones();
 const run=()=>{if(dualMicOpen())return;dualSession('playback');fn();};
 if(dualMicOpen()||(wait&&typeof wait.then==='function')){Promise.resolve(wait).then(run);return;}
 run();
}
function dualSetGain(){
 const value=1,ctx=dualAudioCtx;
 if(dualGain&&dualGain.gain){
  const now=ctx&&isFinite(ctx.currentTime)?ctx.currentTime:0;
  try{if(dualGain.gain.cancelScheduledValues)dualGain.gain.cancelScheduledValues(now);}catch(_){}
  try{
   if(dualGain.gain.setValueAtTime)dualGain.gain.setValueAtTime(value,now);
   else dualGain.gain.value=value;
  }catch(_){dualGain.gain.value=value;}
 }
 if(dualEl){try{dualEl.volume=dualRouted?1:Math.min(1,value);}catch(_){}}
}
function dualApplyVolume(){dualSetGain();}
function dualEnsureOutput(){
 if(dualEl)return dualEl;
 const Ctor=window.Audio;if(typeof Ctor!=='function')return null;
 dualEl=new Ctor();dualEl.preload='auto';
 try{dualEl.volume=1;}catch(_){}
 try{dualEl.setAttribute('playsinline','');dualEl.setAttribute('webkit-playsinline','');}catch(_){}
 return dualEl;
}
function dualRouteOutput(){
 if(dualRouted||!dualEl)return;
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!Ctx){dualApplyVolume();return;}
 try{
  if(!dualAudioCtx||dualAudioCtx.state==='closed')dualAudioCtx=new Ctx();
  if(dualAudioCtx.state==='suspended'&&dualAudioCtx.resume)dualAudioCtx.resume();
  dualGain=dualAudioCtx.createGain();
  dualSetGain();
  const source=dualAudioCtx.createMediaElementSource(dualEl);
  source.connect(dualGain);dualGain.connect(dualAudioCtx.destination);
  dualRouted=true;
  dualSetGain();
 }catch(_){dualRouted=false;dualGain=null;dualSetGain();}
}
function dualUnlockOutput(){
 const el=dualEnsureOutput();if(!el)return;
 dualRouteOutput();
 if(!dualSilent){try{dualSilent=dualMakeSilent();}catch(_){dualSilent='';}}
 try{
  el.onended=el.onerror=null;
  if(dualSilent&&el.src!==dualSilent)el.src=dualSilent;
  const pending=el.play();
  if(pending&&pending.catch)pending.catch(()=>{});
  dualHeld=true;
 }catch(_){}
 dualResumeOutput();
 dualApplyVolume();
}
function dualResumeOutput(){
 try{if(dualAudioCtx&&dualAudioCtx.state==='suspended')dualAudioCtx.resume();}catch(_){}
 try{if(dualSynthInstance&&dualSynthInstance.resume)dualSynthInstance.resume();}catch(_){}
}
function dualHaltOutput(){
 const el=dualEl;if(!el)return;
 el.onended=el.onerror=null;
 if(el.src&&el.src!==dualSilent){try{el.pause();}catch(_){}}
}
function dualSpokenText(text){
 const api=window.ReadFoxDialogueAudio;
 return api&&api.speechText?api.speechText(text):String(text||'').replace(/\s+/g,' ').trim();
}
function dualFetchLine(text,speaker){
 const spoken=dualSpokenText(text);
 const voice=dualVoiceName(speaker),key=voice+'\n'+spoken,hit=dualClips.get(key);if(hit)return hit;
 const endpoint=(window.READFOX_CONFIG&&window.READFOX_CONFIG.speechEndpoint)||'https://readfox.gemerpc.workers.dev/speech';
 const job=fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:spoken,voice:voice})}).then(response=>{
  const type=response.headers.get('Content-Type')||'';
  if(!response.ok||type.indexOf('audio/')!==0)throw new Error('speech');
  return response.arrayBuffer();
 }).then(bytes=>URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'})));
 job.catch(()=>{dualClips.delete(key);});
 dualClips.set(key,job);
 return job;
}
function dualPrefetchNext(){
 const scene=dualScene();if(!state.dual||!scene)return;
 const next=scene.lines[state.dual.index+1];
 if(next)dualFetchLine(next.en,next.speaker).catch(()=>{});
}
function dualNamedVoices(){
 const native=window.speechSynthesis;let voices=[];
 try{voices=native&&native.getVoices?native.getVoices()||[]:[];}catch(_){voices=[];}
 const english=[];
 for(let i=0;i<voices.length;i++)if(/^en/i.test(String(voices[i]&&voices[i].lang||'')))english.push(voices[i]);
 const femaleName=/samantha|karen|moira|tessa|victoria|fiona|kate|serena|martha|allison|ava|susan|zira|hazel|nicky|veena|female/i;
 const maleName=/daniel|alex|fred|aaron|david|rishi|arthur|gordon|oliver|nathan|ralph|albert|bruce|male/i;
 let female=null,male=null;
 for(let i=0;i<english.length;i++){
  const name=String(english[i].name||'');
  if(!female&&(name.toLowerCase().indexOf('female')!==-1||femaleName.test(name)))female=english[i];
  if(!male&&name.toLowerCase().indexOf('female')===-1&&(name.toLowerCase().indexOf('male')!==-1||maleName.test(name)))male=english[i];
 }
 if(!male)male=english[0]||null;
 if(!female)female=english.length>1?english[english[0]===male?1:0]:male;
 if(female&&male&&female===male&&english.length>1){for(let i=0;i<english.length;i++)if(english[i]!==male){female=english[i];break;}}
 return {tommy:male,hailey:female&&female!==male?female:female};
}
function dualSystemSpeak(text,speaker,rate,onend,onblock){
 const native=window.speechSynthesis;
 if(!native||typeof native.speak!=='function'){if(onblock)onblock();return;}
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang='en-US';utterance.rate=rate||1;
 try{utterance.volume=1;}catch(_){}
 try{const pair=dualNamedVoices();const chosen=speaker==='hailey'?pair.hailey:pair.tommy;if(chosen)utterance.voice=chosen;}catch(_){}
 utterance.onend=()=>{if(onend)onend();};
 utterance.onerror=event=>{
  const reason=event&&event.error;
  if(reason==='interrupted'||reason==='canceled'||reason==='cancelled')return;
  if((reason==='not-allowed'||reason==='not-allowed-error')&&onblock)onblock();
  else if(onend)onend();
 };
 try{native.resume?.();native.speak(utterance);}catch(_){if(onblock)onblock();}
}
function dualPlayUrl(url,rate,still,onend,onfail,onstart){
 const el=dualEnsureOutput();if(!el){onfail('missing');return;}
 const start=()=>{
  if(!still())return;
  dualSetGain();
  el.onended=el.onerror=null;
  if(!el.paused){try{el.pause();}catch(_){}}
  try{el.src=url;el.playbackRate=1;el.defaultPlaybackRate=1;if('preservesPitch'in el)el.preservesPitch=true;}catch(_){}
  let pending;
  try{pending=el.play();}catch(error){onfail(error&&error.name==='NotAllowedError'?'blocked':'media');return;}
  const arm=()=>{
   if(!still())return;
   dualSetGain();
   if(onstart)onstart(el);
   el.onended=()=>{el.onended=el.onerror=null;onend();};
   el.onerror=()=>{el.onended=el.onerror=null;onfail('media');};
  };
  if(pending&&typeof pending.then==='function')pending.then(()=>arm()).catch(error=>{if(!still())return;onfail(error&&error.name==='NotAllowedError'?'blocked':'media');});
  else arm();
 };
 if(dualAudioCtx&&dualAudioCtx.state==='suspended'&&dualAudioCtx.resume)Promise.resolve(dualAudioCtx.resume()).then(start,start);
 else start();
}
function dualPlayCloud(text,speaker,onend,onblock){
 const token=++dualToken;dualClearSpeakTimer();
 const value=String(text||'').trim();if(!value){if(onend)onend();return;}
 const loading=dualFetchLine(value,speaker);
 dualPrefetchNext();
 const rate=1;
 let settled=false;
 const finish=blocked=>{
  if(settled||token!==dualToken)return;
  settled=true;dualClearSpeakTimer();dualSpeaking=false;
  if(blocked){if(onblock)onblock();return;}
  if(onend)onend();
 };
 const words=value.split(/\s+/).filter(Boolean).length||1;
 const armTimer=el=>{
  const duration=el&&Number.isFinite(el.duration)&&el.duration>0?el.duration*1000+3000:words*900+8000;
  dualClearSpeakTimer();
  dualSpeakTimer=setTimeout(()=>finish(false),Math.min(90000,Math.max(8000,duration)));
 };
 dualSpeaking=true;
 const system=()=>{if(token!==dualToken)return;armTimer();dualSystemSpeak(value,speaker,rate,()=>finish(false),()=>finish(true));};
 loading.then(url=>{
  if(token!==dualToken)return;
  dualWhenQuiet(()=>{
   if(token!==dualToken||dualMicOpen())return;
   dualPlayUrl(url,1,()=>token===dualToken&&!dualMicOpen(),()=>finish(false),reason=>reason==='blocked'?finish(true):system(),armTimer);
  });
 }).catch(()=>{if(token===dualToken)dualWhenQuiet(()=>{if(token===dualToken&&!dualMicOpen())system();});});
}
function dualScrollCue(){
 const node=document.querySelector('#dualScript .is-speaking')||document.querySelector('#dualScript .is-current');
 if(!node||!node.getBoundingClientRect)return;
 const rect=node.getBoundingClientRect();
 const header=document.querySelector('.site-header');
 const topLimit=(header&&header.getBoundingClientRect?header.getBoundingClientRect().bottom:0)+12;
 const bar=document.querySelector('.dual-preview-bar');
 const bottomLimit=(bar&&bar.getBoundingClientRect?bar.getBoundingClientRect().top:window.innerHeight)-12;
 try{
  if(rect.top<topLimit)window.scrollBy(0,rect.top-topLimit);
  else if(rect.bottom>bottomLimit)window.scrollBy(0,rect.bottom-bottomLimit);
 }catch(_){}
}
function dualWarmVoices(){
 const native=window.speechSynthesis;if(!native||dualVoicesHooked)return;dualVoicesHooked=true;
 try{native.getVoices();}catch(_){}
 try{native.addEventListener?.('voiceschanged',()=>{try{native.getVoices();}catch(_){}});}catch(_){}
}
function dualReadLine(){
 if(!state.dual||state.dual.phase!=='picker'||dualPreview!=='run')return;
 const scene=dualScene(),line=scene&&scene.lines[state.dual.index];
 if(!line){dualPreview='';dualReadPlaying=false;dualSpoken=-1;state.dual.index=0;render();return;}
 const index=state.dual.index;
 dualReadPlaying=true;dualSpoken=index;render();dualScrollCue();
 dualPlayCloud(line.en,line.speaker,()=>{
  if(!state.dual||state.dual.phase!=='picker'||dualPreview!=='run'||state.dual.index!==index)return;
  state.dual.index+=1;
  if(!scene.lines[state.dual.index]){dualPreview='';dualReadPlaying=false;dualSpoken=-1;state.dual.index=0;save();render();return;}
  save();dualReadLine();
 },()=>{});
}
function dualPreviewSay(index){
 const scene=dualScene(),line=scene&&scene.lines[index];
 if(!line||!state.dual||state.dual.phase!=='picker')return;
 dualWarmVoices();dualUnlockOutput();
 dualPreview='line';dualReadPaused=true;dualReadPlaying=false;
 state.dual.index=index;dualSpoken=index;render();dualScrollCue();
 dualPlayCloud(line.en,line.speaker,()=>{
  if(dualPreview!=='line'||dualSpoken!==index)return;
  dualPreview='';dualSpoken=-1;render();
 },()=>{});
}
function dualPreviewBar(){
 if(dualPreview==='line')return '<div class="dual-preview-bar"><button type="button" class="dual-secondary dual-stop" data-dual-action="preview-stop">Стоп</button></div>';
 if(dualPreview!=='run'&&dualPreview!=='pause')return '';
 return '<div class="dual-preview-bar"><button type="button" class="dialogue-primary dual-listen" data-dual-action="preview-toggle">'+(dualPreview==='run'?'Пауза':'Продолжить')+'</button><button type="button" class="dual-secondary dual-stop" data-dual-action="preview-stop">Стоп</button></div>';
}
function dualScriptHtml(scene,d){
 let html='<div class="dual-script" id="dualScript">';
 for(let i=0;i<scene.lines.length;i++){
  const line=scene.lines[i],yours=!!d.role&&line.speaker===d.role;
  const current=(dualPreview==='run'||dualPreview==='pause')&&i===d.index?' is-current':'';
  const speaking=dualSpoken===i?' is-speaking':'';
  const ru=line.ru?'<span class="dual-ru">'+esc(line.ru)+'</span>':'';
  html+='<article class="dual-line'+(yours?' is-mine':'')+current+speaking+'"><button type="button" class="dual-line-hit" data-dual-say="'+i+'" aria-label="Прослушать реплику '+esc(dualName(line.speaker))+'"><span class="dual-line-who">'+esc(dualName(line.speaker))+(yours?' · ты':'')+'</span><span class="dual-en" lang="en">'+esc(line.en)+'</span>'+ru+'</button></article>';
 }
 return html+'</div>';
}
function dualCoachWord(){return dualCoach&&dualCoach.words[0]||null;}
function dualBeginCoach(mismatches){
 const words=[];
 for(let i=0;i<mismatches.length&&words.length<3;i++)if(mismatches[i]&&mismatches[i].expected)words.push(mismatches[i].expected);
 if(!words.length){dualAdvance();return;}
 dualCoach={index:state.dual.index,words:words,attempts:0};
 dualPromptCoach(true);
}
function dualCoachNext(){
 if(!dualCoach)return;
 dualCoach.words=dualCoach.words.slice(1);dualCoach.attempts=0;dualNotice='';
 if(!dualCoach.words.length){dualCoach=null;dualAdvance();return;}
 dualPromptCoach(true);
}
function dualPromptCoach(intro){
 const item=dualCoachWord();if(!item){dualCoachNext();return;}
 render();
 const shown=dualSurface(dualLine()&&dualLine().en,item);
 const after=()=>{if(dualAuto&&dualCoach&&!dualListening)dualListenWord();};
 if(intro)dualSpeak(COACH_INTRO,()=>dualSpeak(shown,after,0.7,'en-US'),null,'ru-RU');
 else dualSpeak(shown,after,0.7,'en-US');
}
function dualCoachMiss(){
 if(!dualCoach)return;
 dualCoach.attempts+=1;
 if(dualCoach.attempts>=2){dualNotice='Хорошо, идём дальше';render();dualCoachNext();return;}
 dualPromptCoach(false);
}
function dualListenWord(){
 const item=dualCoachWord();if(!item||!state.dual||dualListening||!dualCanListen())return;
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
 const target=item;
 dualUnlockOutput();dualStopAudio();dualListening=true;render();
 const rec=new Rec();dualRec=rec;rec.lang='en-US';rec.interimResults=false;rec.continuous=false;
 const life=window.ReadFoxAudioLifecycle;rec.micId=life?.beginMic('dual-word');
 let said='';
 const finish=okText=>{
  if(!dualListening)return;dualListening=false;dualClearTimer();
  rec.onresult=rec.onerror=rec.onend=null;dualRec=null;
  try{rec.abort();}catch(_){ }
  if(rec.micId&&life){life.micEvent(rec.micId,'audio-ended');life.endMic(rec.micId,{reason:'dual-word'});}
  const cmp=window.ReadFoxDialogueScripts?.compareWords?.(target,okText||'');
  if(cmp&&cmp.total&&cmp.mismatches.length===0){dualNotice=COACH_PRAISE;render();dualSpeak(COACH_PRAISE,()=>{dualNotice='';dualCoachNext();},null,'ru-RU');return;}
  dualCoachMiss();
 };
 dualTimer=setTimeout(()=>{if(dualListening)finish(said);},8000);
 rec.onresult=event=>{said='';let final=false;for(let i=0;i<event.results.length;i++){said+=event.results[i][0].transcript;if(event.results[i].isFinal)final=true;}if(final)finish(said);};
 rec.onerror=()=>finish(said);
 rec.onend=()=>{if(dualListening)finish(said);};
 dualSession('play-and-record');
 try{rec.start();}catch(_){finish('');}
}
function dualClick(b){
 if(b.dataset.dualWord){const card=b.closest('[data-dual-line]');const scene=dualScene();const line=scene&&scene.lines[Number(card&&card.dataset.dualLine)];if(line)bridge().openWord?.(b,b.dataset.dualWord,line.en,line.ru);return;}
 if(b.dataset.dualSave!=null&&b.dataset.dualSave!==''){const scene=dualScene();const line=scene&&scene.lines[Number(b.dataset.dualSave)];if(line)bridge().savePhrase?.(line.en,line.ru);return;}
 if(b.dataset.dualSay!=null&&b.dataset.dualSay!==''){const scene=dualScene();const index=Number(b.dataset.dualSay);const line=scene&&scene.lines[index];if(line){if(state.dual&&state.dual.phase==='picker')dualPreviewSay(index);else{dualUnlockOutput();dualTapIndex=-1;dualPlayCloud(line.en,line.speaker,()=>{if(dualAuto)dualAutoKick();},()=>{dualTapIndex=index;render();});}}return;}
 switch(b.dataset.dualAction){
  case 'back':dualAuto=false;dualCoach=null;dualPreview='';dualSpoken=-1;dualStopAudio();state.dual=null;dualNotice='';save();render();break;
  case 'role':if(state.dual&&b.dataset.dualRole){state.dual.role=b.dataset.dualRole;save();render();}break;
  case 'begin':dualBegin();break;
  case 'slow':if(state.dual){state.dual.slow=!state.dual.slow;save();render();}break;
  case 'memory':if(state.dual){state.dual.memory=!state.dual.memory;if(!state.dual.memory)state.dual.reveal=0;save();render();}break;
  case 'auto':if(dualAuto)dualStopAuto();else{dualUnlockOutput();dualUnlock();dualAuto=true;window.ReadFoxVoice?.stop?.();voice?.stop();render();if(dualCoach){if(!dualSpeaking)dualListenWord();}else dualAutoKick();}break;
  case 'coach-repeat':dualUnlock();dualListenWord();break;
  case 'coach-replay':dualUnlock();dualPromptCoach(false);break;
  case 'coach-next':dualCoachNext();break;
  case 'coach-save':{const item=dualCoachWord(),line=dualLine();if(item&&line){const shown=dualSurface(line.en,item);bridge().openWord?.(b,shown,line.en,line.ru);}break;}
  case 'say-one':if(b.dataset.dualOne){dualUnlock();dualSpeak(b.dataset.dualOne,()=>{if(dualAuto&&!dualCoach&&state.dual&&state.dual.phase==='play')dualAutoKick();},0.7,'en-US');}break;
  case 'preview':if(state.dual&&state.dual.phase==='picker'){dualWarmVoices();dualUnlockOutput();dualAuto=false;dualCoach=null;dualPreview='run';dualReadPaused=false;dualReadPlaying=true;state.dual.index=0;save();dualReadLine();}break;
  case 'preview-toggle':if(state.dual&&state.dual.phase==='picker'&&dualPreview==='run'){dualPreview='pause';dualReadPaused=true;dualReadPlaying=false;dualSpoken=-1;dualStopAudio();render();dualScrollCue();}else if(state.dual&&state.dual.phase==='picker'&&dualPreview==='pause'){dualWarmVoices();dualUnlockOutput();dualPreview='run';dualReadPaused=false;dualReadLine();}break;
  case 'preview-stop':if(state.dual&&state.dual.phase==='picker'){dualPreview='';dualReadPaused=true;dualReadPlaying=false;dualSpoken=-1;state.dual.index=0;dualStopAudio();render();}break;
  case 'speak':dualListen();break;
  case 'skip':dualStopAudio();dualFinishTurn('',false);break;
  case 'hint':dualHint();break;
  case 'partner':dualUnlockOutput();dualTapIndex=-1;dualPlayPartner();break;
  case 'swap':dualRestart(true);break;
  case 'again':dualRestart(false);break;
 }
}
function dualMarkup(){
 const d=state.dual,scene=dualScene();if(!d||!scene)return setup();
 const back='<button type="button" class="dialogue-link" data-dual-action="back">К темам</button>';
 if(d.phase==='picker'){
  return '<section class="dual-screen'+(dualPreview?' is-previewing':'')+'"><div class="dialogue-kicker">ДИАЛОГ ПО РОЛЯМ</div><h1>'+esc(topics[d.topic].title)+'</h1><p>Выбери, за кого говорить. Сцена уже ниже: её можно прослушать целиком или нажать любую реплику. Второго персонажа озвучит приложение.</p><div class="dual-roles">'+scene.characters.map(c=>'<button type="button" class="dual-role'+(d.role===c.id?' is-selected':'')+'" data-dual-action="role" data-dual-role="'+esc(c.id)+'" aria-pressed="'+(d.role===c.id)+'">'+esc(dualName(c.id))+'</button>').join('')+'</div><div class="dialogue-start-row"><button type="button" class="dialogue-primary" data-dual-action="begin"'+(d.role?'':' disabled')+'>Начать</button><button type="button" class="dialogue-primary dual-listen" data-dual-action="preview">Прослушать весь диалог</button></div>'+back+dualScriptHtml(scene,d)+dualPreviewBar()+'</section>';
 }
 if(d.phase==='done'){
  const mine=dualName(d.role),other=scene.characters.map(c=>dualName(c.id)).filter(name=>name!==mine).join(' и ');
  return '<section class="dual-screen dual-done"><div class="dialogue-completion-trophy" aria-hidden="true">🎭</div><span class="dialogue-kicker">ДИАЛОГ ПО РОЛЯМ</span><h1>Сцена сыграна</h1><p>Ты говорил за '+esc(mine)+'. '+esc(other)+' можно взять в следующий раз. Опыт за эту сцену не начисляется.</p><div class="dialogue-completion-actions"><button type="button" class="dialogue-primary" data-dual-action="swap">Поменяться ролями</button><button type="button" class="dialogue-primary dual-again" data-dual-action="again">Заново</button>'+back+'</div></section>';
 }
 const mine=d.role,bubbles=[];
 for(let i=0;i<scene.lines.length;i++){
  const reading=d.phase==='listen',line=scene.lines[i],learner=line.speaker===mine,current=i===d.index,coaching=!reading&&current&&dualCoach&&dualCoach.index===i,hide=!reading&&current&&learner&&!!d.memory&&!coaching,note=d.notes&&d.notes[i];
  const soft=coaching&&dualCoachWord()?dualCoachWord():'';
  const marks=note&&note.marks&&!hide?note.marks:null;
  const english=hide?(()=>{const part=window.ReadFoxDialogueScripts.reveal(line.en,d.reveal||0);return part.text?dualWords(part.text,soft)+'<span class="dual-mask"> …</span>':'<span class="dual-mask">Фраза скрыта</span>';})():dualWords(line.en,soft,marks);
  const emoji=note&&note.kind==='ok'?'✅':coaching||note&&note.kind==='almost'?'🟡':note?'❌':'';
  const verdict=emoji?'<p class="dual-match"><span aria-hidden="true">'+emoji+'</span> '+(note&&note.kind==='ok'?'Близко к реплике.':coaching||note&&note.kind==='almost'?'Почти':note&&note.heard?'Идём дальше.':'Не расслышали. Идём дальше.')+'</p>':'';
  const glow=!dualMotionOk()||dualGlowIndex!==i?'':' is-glow';
  const speaking=reading&&dualReadPlaying&&current?' is-speaking':'';
  const hear=!learner&&dualTapIndex===i?'<button type="button" class="dual-hear" data-dual-action="partner">▶ Послушать</button>':'';
  bubbles.push('<article class="dual-bubble '+(learner?'is-learner':'is-partner')+(current?' is-current':'')+glow+speaking+'" data-dual-line="'+i+'"><header><span>'+esc(dualName(line.speaker))+(learner&&!reading?' · ты':'')+'</span><span class="dual-tools"><button type="button" class="dual-icon" data-dual-say="'+i+'" aria-label="Прослушать реплику '+esc(dualName(line.speaker))+'">'+dualSound+'</button><button type="button" class="dual-icon" data-dual-save="'+i+'" aria-label="Сохранить фразу">+</button></span></header><p class="dual-en" lang="en">'+english+'</p><p class="dual-ru">'+esc(line.ru)+'</p>'+(note&&note.heard?'<p class="dual-heard">Услышали: '+esc(note.heard)+'</p>':'')+verdict+hear+'</article>');
 }
 const line=scene.lines[d.index],learner=line&&line.speaker===mine;
 let bar='';
 const coachItem=dualCoach&&dualCoach.index===d.index?dualCoachWord():'';
 if(coachItem){
  const shown=dualSurface(line&&line.en,coachItem),listen=dualCanListen();
  bar='<div class="dual-bar"><div class="dual-bar-inner"><div class="dual-coach" role="status"><p class="dual-coach-lead">'+esc(dualNotice||COACH_INTRO)+'</p><p class="dual-coach-word"><span lang="en">'+esc(shown)+'</span><button type="button" class="dual-icon" data-dual-action="coach-save" aria-label="Сохранить слово">+</button></p><div class="dual-actions"><button type="button" class="dialogue-primary" data-dual-action="coach-repeat"'+(listen&&!dualListening?'':' disabled')+'>'+(dualListening?'Слушаю…':'Повторить')+'</button><button type="button" class="dual-secondary" data-dual-action="say-one" data-dual-one="'+esc(shown)+'">Повторить только это слово</button><button type="button" class="dual-secondary" data-dual-action="coach-replay">Послушать ещё</button><button type="button" class="dual-secondary" data-dual-action="coach-next">Дальше</button></div></div></div></div>';
 }else if(d.phase==='listen'){
  bar='<div class="dual-bar"><div class="dual-bar-inner"><p class="dual-notice">Слушаем весь диалог, без микрофона и без проверки.</p><div class="dual-actions"><button type="button" class="dialogue-primary" data-dual-action="preview-toggle">'+(dualReadPlaying&&!dualReadPaused?'Пауза':'Слушать')+'</button><button type="button" class="dual-secondary" data-dual-action="preview-stop">Стоп</button><button type="button" class="dual-secondary" data-dual-action="begin">Начать практику</button></div></div></div>';
 }else if(learner){
  const listen=dualCanListen();
  bar='<div class="dual-bar"><div class="dual-bar-inner"><p id="dualInterim" class="dual-interim">'+(dualListening?'Слушаю…':'')+'</p>'+(dualNotice?'<p class="dual-notice">'+esc(dualNotice)+'</p>':'')+'<div class="dual-actions"><button type="button" class="dialogue-primary" data-dual-action="speak"'+(listen&&!dualListening?'':' disabled')+'>'+(dualListening?'Слушаю…':'Говорить')+'</button><button type="button" class="dual-secondary" data-dual-action="skip">Пропустить</button><button type="button" class="dual-secondary" data-dual-action="hint"'+(dualListening?' disabled':'')+'>Подсказка</button></div>'+(listen?'':'<p class="dual-notice">Распознавание недоступно. Нажми «Пропустить», чтобы продолжить.</p>')+'</div></div>';
 }else bar='<div class="dual-bar"><div class="dual-bar-inner"><div class="dual-actions"><button type="button" class="dialogue-primary" data-dual-action="partner">'+(dualTapIndex===d.index?'▶ Послушать':'Слушать')+'</button></div><p class="dual-notice">'+esc(dualName(line&&line.speaker))+' говорит. Микрофон выключен.</p></div></div>';
 return '<section class="dual-play"><header class="dual-top"><button type="button" class="dialogue-link" data-dual-action="back">К темам</button><strong>'+esc(topics[d.topic].title)+'</strong>'+dualStreakHtml()+'<span class="dual-toggles"><button type="button" class="dual-toggle" data-dual-action="auto" aria-pressed="'+dualAuto+'">'+(dualAuto?'Стоп':'Авто')+'</button><button type="button" class="dual-toggle" data-dual-action="memory" aria-pressed="'+d.memory+'">По памяти</button><button type="button" class="dual-toggle" data-dual-action="slow" aria-pressed="'+d.slow+'">Медленнее</button></span></header><div class="dual-log" id="dualLog">'+bubbles.join('')+'</div>'+bar+'</section>';
}
const dualSound='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5"/></svg>';
function dualPlace(){
 const log=document.getElementById('dualLog'),bar=document.querySelector('.dual-bar'),current=log&&log.querySelector('.is-current');
 if(bar)document.documentElement.style.setProperty('--dual-bar',(bar.offsetHeight+12)+'px');
 if(!log||!current||!bar)return;
 const gap=24;
 for(let guard=0;guard<5;guard++){
  const rect=current.getBoundingClientRect(),limit=bar.getBoundingClientRect().top-gap;
  if(rect.bottom<=limit)break;
  log.scrollTop+=rect.bottom-limit;
 }
 const logTop=log.getBoundingClientRect().top,top=current.getBoundingClientRect().top;
 if(top<logTop+8){
  log.scrollTop-=logTop+8-top;
  const again=current.getBoundingClientRect();
  if(again.bottom>bar.getBoundingClientRect().top-8)log.scrollTop+=again.bottom-(bar.getBoundingClientRect().top-8);
 }
}
function render(scroll=false){
 const el=document.getElementById('dialogueContent');if(!el)return;
 // A thread that was hidden (first load, another tab) opens on the last reply instead of scrolling through history.
 const prev=document.getElementById('dialogueMessages'),visible=logShown&&!!prev&&prev.clientHeight>0,oldScroll=visible?prev.scrollTop:0;
 if(state.session){updateUsed(state.session);if(isComplete(state.session))complete(state.session);else state.session.completed=false;}
 const s=state.session,live=!!s&&!s.completed;
 // History restored from storage appears at once; only messages that arrive while the chat is open animate in.
 if(live&&seenSession!==s.id){seen.clear();s.messages.forEach(m=>seen.add(m.id));seenSession=s.id;busyShown=busy;followLog=true;}
 el.innerHTML=showingDual()?dualMarkup():s?(s.completed?completedMarkup(s):chat()):setup();
 if(live){s.messages.forEach(m=>seen.add(m.id));busyShown=busy;}
 paintVoice();applyLive();dualPlace();
 el.querySelectorAll('[data-dialogue-insert]').forEach(b=>{b.disabled=!!s&&(busy||s.pending);b.title=s?'Вставить в ответ':'Произнести слово';});
 const log=document.getElementById('dialogueMessages');
 if(log){
  sizeSlides(log);
  if(!visible){log.scrollTop=log.scrollHeight;followLog=true;}
  else{log.scrollTop=oldScroll;if(scroll){if(followLog)requestAnimationFrame(()=>{if(log.isConnected)scrollToEnd(true);});else jumpButton(true);}}
 }
 logShown=!!log&&log.clientHeight>0;
 watchLog(log);
}
function bind(){const el=document.getElementById('dialogueContent');if(!el||el.dataset.aiBound)return;el.dataset.aiBound='1';el.addEventListener('pointerdown',e=>{if(e.target.closest('[data-dialogue-insert]')&&document.activeElement?.id==='dialogueInput')e.preventDefault();});el.addEventListener('click',e=>{if(settingsOpen&&!e.target.closest('#dialogueSettings,[data-dialogue-action="settings"]'))toggleSettings(false);const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.dualWord||b.dataset.dualSay!=null||b.dataset.dualSave!=null||b.dataset.dualAction){e.stopPropagation();dualClick(b);return;}if(b.dataset.dialogueEngine){pauseForTyping();window.ReadFoxDialogueAudio?.configure({engine:b.dataset.dialogueEngine});syncSettings();paintVoice();}else if(b.dataset.dialogueTopic){state.selectedTopic=b.dataset.dialogueTopic;save();render();}else if(b.dataset.dialogueInsert){insertWord(b.dataset.dialogueInsert);if(b.closest('#dialogueSettings'))toggleSettings(false);}else if(b.dataset.dialogueSay){sayPhrase(Number(b.dataset.dialogueSay));}else if(b.dataset.dialogueTranslate){const id=Number(b.dataset.dialogueTranslate);shown.has(id)?shown.delete(id):shown.add(id);render();}else{switch(b.dataset.dialogueAction){case 'voice-toggle':if(voiceState.active)pauseForTyping();else enableVoice();break;case 'voice-again':toggleSettings(false);if(voiceState.active||voiceState.phase!=='idle')recoverVoiceSound();else enableVoice(true);break;case 'theme':document.getElementById('themeToggleBtn')?.click();break;case 'jump':scrollToEnd(true);break;case 'start':start();break;case 'dual':openDual();break;case 'learn':bridge().openView?.('home');break;case 'retry':requestReply();break;case 'topics':stop();state.session=null;error='';save();render();break;case 'hint':hintShown=!hintShown;render();break;case 'exit':if(state.session?.messages.some(m=>m.role==='user')&&!confirm('Выйти из разговора? Текущая беседа будет закрыта.'))break;stop();state.session=null;error='';save();render();break;case 'settings':toggleSettings();break;}}});el.addEventListener('focusin',e=>{if(e.target.id==='dialogueInput')pauseForTyping();});el.addEventListener('input',e=>{if(e.target.id==='dialogueInput'&&state.session){state.session.draft=e.target.value;syncSend();save();}});el.addEventListener('submit',e=>{if(e.target.id==='dialogueForm'){e.preventDefault();const s=state.session;if(s&&!s.draft.trim()&&voiceState.active&&voiceState.phase==='listening'&&voiceState.interim){voice?.finish();return;}send();}});render();}
window.ReadFoxDialogue=Object.freeze({render,stop,exportState:()=>JSON.parse(JSON.stringify(state)),importState:value=>{stop();state=clean(value);error='';shown.clear();save();render();}});
window.visualViewport?.addEventListener('resize',fitViewport);window.visualViewport?.addEventListener('scroll',fitViewport);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&settingsOpen)toggleSettings(false);});
try{window.ReadFoxDialogueAudio?.onChange?.(dualApplyVolume);}catch(_){}
document.addEventListener('DOMContentLoaded',bind);window.addEventListener('readfox:ready',bind);window.addEventListener('readfox:view',e=>{if(e.detail?.view==='dialogue'){window.ReadFoxVoice?.stop?.();bind();render(true);}else stop();});window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden&&voiceState.active)voice?.pause('Разговор на паузе. Нажми «Продолжить голосом», когда вернёшься.');});if(document.readyState!=='loading')bind();
})();
