const reminder=document.getElementById('weeklyReminder'),reminderKey='drain-weekly-calendar-opened-v1';reminder.hidden=localStorage.getItem(reminderKey)==='1';reminder.addEventListener('click',()=>{try{localStorage.setItem(reminderKey,'1')}catch{} setTimeout(()=>{reminder.hidden=true},0)});
const planKey='drain-program-v3';

function readPlan(){const saved=JSON.parse(localStorage.getItem(planKey)||'null');if(saved)return saved;const prior=JSON.parse(localStorage.getItem('setdas-program-v2')||'null')||schedule;return prior.map(rows=>rows.map(([id,...rest])=>[id===4?40:id===16?41:id,...rest]))}
let plan=readPlan();
let today=new Date(),todayIndex=(today.getDay()+6)%7;
let day=todayIndex;
const key='set-defteri-v1', records=JSON.parse(localStorage.getItem(key)||'[]');
const accountKey='drain-local-account-v1';let account=JSON.parse(localStorage.getItem(accountKey)||'null');
// Recover pre-onboarding profiles using the original storage keys.
const profilePrefix = 'drain-profile-v1-';
const former = localStorage.getItem(key + '-user');
const savedProfiles = Object.keys(localStorage)
  .filter(name => name.startsWith(profilePrefix))
  .map(name => name.slice(profilePrefix.length));
const known = [former, ...records.map(row => row.user), ...savedProfiles]
  .find(id => id && (records.some(row => row.user === id) || savedProfiles.includes(id)));
const userId = account?.id || known || ('local-' + crypto.randomUUID());
person.add(new Option(account?.name || known || 'Sporcu', userId));
person.value = userId;
let weekOffset=0;

function dayDate(i){const d=new Date(today);d.setHours(12,0,0,0);d.setDate(d.getDate()+i-todayIndex+weekOffset*7);return d}

function dateOfDay(){return isoDay(dayDate(day))}

function isoDay(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}

function history(id){return records.filter(r=>r.user===person.value&&r.id===id).sort((a,b)=>b.date.localeCompare(a.date))}

function describe(r){return [r.kg+' kg',r.seat?'Koltuk '+r.seat:'',r.sets?.length?r.sets.map(s=>s.kg+'×'+s.reps).join(' / '):''].filter(Boolean).join(' · ')}

function dayGroups(rows,records,user,date){
 const completed=new Map(records.filter(r=>r.user===user&&r.date===date).map(r=>[r.id,r.completedAt??r.loggedAt??0]));
 return {remaining:rows.filter(([id])=>!completed.has(id)),finished:rows.filter(([id])=>completed.has(id)).sort(([a],[b])=>completed.get(a)-completed.get(b))};
}

function render(){historyReturn='';loadDaily();drawSession();weekLabel.textContent=dayDate(0).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' – '+dayDate(6).toLocaleDateString('tr-TR',{day:'numeric',month:'short',year:'numeric'});
days.replaceChildren(...short.map((v,i)=>{const b=document.createElement('button');const datum=dayDate(i);b.innerHTML=v+'<b>'+datum.getDate()+'</b>';b.setAttribute('aria-label',week[i]);b.className=i===day?'active':'';b.onclick=()=>{day=i;render()};return b}));
const rows=plan[day],date=dateOfDay(),count=rows.filter(([id])=>history(id).some(r=>r.date===date)).length;
const calendar=new Date(date+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'});hero.innerHTML='<div><small>'+calendar.toLocaleUpperCase('tr')+'</small><h1>'+week[day]+'</h1><p>'+(rows.length?(account?.program||'Hipertrofi Max'):'Dinlenme günü')+'</p></div>'+(rows.length?'<div class="ring" style="--pct:'+100*count/rows.length+'%" aria-label="'+count+' / '+rows.length+' tamamlandı"><span>'+count+' / '+rows.length+'</span></div>':'');
list.replaceChildren();finishSlot.replaceChildren();if(!rows.length){const rest=document.createElement('article');rest.className='rest';let offset=1;while(offset<=7&&!plan[(day+offset)%7].length)offset++;if(offset<=7){const next=(day+offset)%7;rest.innerHTML='<small>Sıradaki antrenman</small><h2>'+week[next]+'</h2><p>'+plan[next].slice(0,2).map(row=>names[row[0]]).join(' · ')+'</p><button class="nextDay">Programı aç</button>';rest.querySelector('button').onclick=()=>{if(day+offset>=7)weekOffset++;day=next;render()}}else rest.textContent='Programı düzenle ile ilk hareketini ekle.';list.append(rest);return}
const groups=dayGroups(rows,records,person.value,date);
for(const row of groups.remaining)list.append(card(row));
if(groups.finished.length){const caption=document.createElement('h3');caption.className='finishedHeading';caption.textContent='Tamamlananlar · '+groups.finished.length;list.append(caption)}
for(const row of groups.finished)list.append(card(row));
const extra=document.createElement('details');extra.className='card';extra.innerHTML='<summary>Antrenman sonu · haftada iki antrenman</summary>';for(const id of [20,21])if(!rows.some(r=>r[0]===id))extra.append(card([id,3,'10','']));if(extra.children.length>1)finishSlot.append(extra)
}

function card([id,n,reps,target]){
const date=dateOfDay(),logs=history(id),current=logs.find(r=>r.date===date),previous=logs.find(r=>r.date<date),priorDay=dayDate(day);priorDay.setDate(priorDay.getDate()-7);const lastWeek=logs.find(r=>r.date===isoDay(priorDay)),base=current||lastWeek||previous;
const prefKey=key+'-pref-'+person.value+'-'+id,pref=JSON.parse(localStorage.getItem(prefKey)||'{}');
const el=document.createElement('details');el.className='card';
el.innerHTML='<summary><strong>'+names[id]+'</strong><span class="summaryline">'+n+' × '+reps+' · '+target+'</span><span class="summaryline">'+(current?'Kaydedildi · '+describe(current):previous?'Son kayıt · '+describe(previous):'İlk kayıt')+'</span></summary><form><label>Ağırlık (kg)</label><div class="step"><button type="button" aria-label="Kiloyu azalt">−</button><input class="kg" type="number" aria-label="Ağırlık" inputmode="decimal" min="0" step="any" required><button type="button" aria-label="Kiloyu artır">+</button></div><label><input class="seatToggle" type="checkbox">Koltuk ayarını kaydet</label><select aria-label="Koltuk ayarı">'+Array.from({length:7},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select><label><input type="checkbox" class="track">Set ve tekrarları kaydet</label><div class="sets"></div><button class="primary">'+(current?'Kaydı güncelle':'Hareketi tamamla')+'</button><output></output></form><details><summary>Hareket geçmişi ('+logs.length+')</summary>'+logs.map(r=>'<div class="log">'+r.date.split('-').reverse().join('.')+' · '+describe(r)+'</div>').join('')+'</details>';
el.classList.add('exercise');if(current){el.classList.add('isFinished');el.style.setProperty('--finishAccent',['#a1e3be','#efd49d','#b9d6f0','#e3bad6','#d1c4ed','#a1dfdb','#f1c4a6'][id%7])}
const heading=el.firstElementChild, labels=document.createElement('span');
while(heading.firstChild)labels.append(heading.firstChild);
const thumb=document.createElement(motionData[id]?'img':'span');thumb.className='motion';
if(motionData[id]){thumb.src='data:image/gif;base64,'+motionData[id];thumb.alt=names[id]+' hareket şeması';thumb.loading='lazy'}else{thumb.textContent=categories[id];thumb.style.cssText='display:grid;place-items:center;font-size:13px;color:#addbb4'}
if(lastWeek){const note=document.createElement('span');note.className='summaryline';note.textContent='Geçen hafta · '+describe(lastWeek);labels.append(note)}if(current){const badge=document.createElement('span');badge.className='finishedBadge';badge.textContent='✓ Tamamlandı';labels.prepend(badge)}heading.append(thumb,labels);
const help=document.createElement('details');help.className='help';help.innerHTML='<summary>Açıklama</summary>';
for(const [index,line] of guides[id].entries()){const p=document.createElement('p'),b=document.createElement('b');b.textContent=index?'Uygulama · ':'Konum · ';p.append(b,line);help.append(p)}
if(motionData[id]){const zoom=thumb.cloneNode();zoom.alt=names[id]+' büyütülmüş hareket şeması';zoom.style.height='auto';help.insertBefore(anatomy(id,zoom),help.children[1])}
if(id===0||id===8){const cue=document.createElement('p');cue.textContent='Yükleme · Plakalar makine kolunun yanındaki yükleme pimlerine takılır. Kayıtlarında aynı kilo hesabını kullan.';help.append(cue)}
el.insertBefore(help,el.querySelector('form'));
const q=s=>el.querySelector(s),kg=q('.kg'),seat=q('select'),track=q('.track'),seatToggle=q('.seatToggle'),sets=q('.sets');
kg.value=base?.kg??'';seat.value=base?.seat||logs.find(r=>r.seat&&r.date<date)?.seat||1;
seatToggle.checked=current?!!current.seat:!!pref.seat;track.checked=current?!!current.sets:!!pref.track;

function appendSet(i){const s=current?.sets?.[i];sets.insertAdjacentHTML('beforeend','<label>Set '+(i+1)+' <input aria-label="Set '+(i+1)+' kilosu" type="number" min="0" step="any" inputmode="decimal" placeholder="kg" value="'+(s?.kg??'')+'"> kg <input aria-label="Set '+(i+1)+' tekrarı" type="number" min="1" step="1" required inputmode="numeric" value="'+(s?.reps??'')+'"> tekrar</label>')}
const controls=document.createElement('div');controls.className='toolrow';controls.innerHTML='<button type="button" aria-label="Set azalt">−</button><strong></strong><button type="button" aria-label="Set ekle">+</button>';sets.before(controls);
for(let i=0;i<(current?.sets?.length||n);i++)appendSet(i);
controls.firstChild.onclick=()=>{if(sets.children.length>1)sets.lastElementChild.remove();fields()};
controls.lastChild.onclick=()=>{appendSet(sets.children.length);fields()};

function fields(){controls.hidden=!track.checked;controls.children[1].textContent=sets.children.length+' set';controls.firstChild.disabled=sets.children.length<=1;seat.hidden=!seatToggle.checked;sets.hidden=!track.checked;sets.querySelectorAll('input').forEach(v=>v.disabled=!track.checked);sets.querySelectorAll('input:first-of-type').forEach(v=>v.placeholder=kg.value||'kg')}
fields();kg.oninput=fields;track.onchange=seatToggle.onchange=()=>{fields();localStorage.setItem(prefKey,JSON.stringify({seat:seatToggle.checked,track:track.checked}))};
q('.step').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{kg.value=Math.max(0,Number(kg.value)+(i?2.5:-2.5));fields()});
q('form').onsubmit=e=>{e.preventDefault();const entry={user:person.value,id,date,kg:Number(kg.value),seat:seatToggle.checked?Number(seat.value):null,sets:track.checked?[...sets.children].map(row=>{const [w,r]=row.querySelectorAll('input');return {kg:Number(w.value||kg.value),reps:Number(r.value)}}):null};
entry.loggedAt=Date.now();entry.completedAt=current?(current.completedAt??current.loggedAt??0):entry.loggedAt;const next=records.filter(r=>!(r.user===entry.user&&r.id===id&&r.date===date));next.push(entry);try{localStorage.setItem(key,JSON.stringify(next))}catch{q('output').textContent='Kayıt saklanamadı. Tarayıcı depolamasını kontrol et.';return}const firstFinish=!current&&plan[day].some(row=>row[0]===id)&&plan[day].every(row=>next.some(r=>r.user===entry.user&&r.id===row[0]&&r.date===date));records.splice(0,records.length,...next);if(firstFinish)finishSession(date,entry.loggedAt);render();if(firstFinish){const msg=document.createElement('div');msg.className='finishToast';msg.setAttribute('role','status');msg.textContent='✓ Tebrikler, '+person.selectedOptions[0].text+'! Bugünkü '+plan[day].length+' hareketini tamamladın.';document.body.append(msg);setTimeout(()=>msg.remove(),5500)}};return el}

const foldText=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const selectedList=document.createElement('section');manager.querySelector('#search').before(selectedList);
const openedGroups=new Set();

function anatomy(id,img){const box=document.createElement('figure');box.className='atlas';const region=regions[regionIndex[id]],diagram=document.createElement('aside');diagram.innerHTML=muscleIcons[region];const caption=document.createElement('figcaption');caption.textContent='Ana bölge · '+region;diagram.append(caption);img.removeAttribute('style');img.className='atlasGif';box.append(img,diagram);return box}

function catalogRow(id,present,row){const name=names[id],item=document.createElement('div');item.className='moveRow';
const info=document.createElement('details'),head=document.createElement('summary'),img=new Image(),title=document.createElement('strong');img.loading='lazy';img.decoding='async';img.alt=name+' hareket animasyonu';img.src='data:image/gif;base64,'+motionData[id];title.textContent=name;const words=document.createElement('span');words.append(title);const meta=document.createElement('small');meta.textContent=present?row[1]+' × '+row[2]+' · Açıklama':regions[regionIndex[id]]+' · Açıklama';words.append(meta);head.append(img,words);info.append(head);info.ontoggle=()=>{if(info.open&&info.children.length===1){const big=img.cloneNode();big.className='zoomMove';info.append(anatomy(id,big));for(const line of guides[id]){const p=document.createElement('p');p.textContent=line;info.append(p)}}};const action=document.createElement('button');action.textContent=present?'− Çıkar':'+ Ekle';action.className=present?'removeMove':'addMove';action.setAttribute('aria-label',name+' '+action.textContent);
action.onclick=()=>{
const next=readPlan().map(rows=>[...rows]);next[day]=next[day].filter(row=>row[0]!==id);if(!present)next[day].push([id,3,'6-8','']);try{localStorage.setItem(planKey,JSON.stringify(next))}catch{message.textContent='Program kaydedilemedi.';return}
plan=next;render();showCatalog();message.textContent=name+(present?' çıkarıldı.':' eklendi.')};
item.append(info,action);return item}
const regionHints={"Biceps":"Üst kolun önü · pazı","Triceps":"Üst kolun arkası","Ön kol":"Dirsek ile bilek arası","Trapez":"Ense ve üst sırt","Arka bacak":"Uyluğun arkası","Ön bacak":"Uyluğun önü","İç bacak":"Uyluğun iç tarafı","Baldır":"Dizin altında, bacağın arkası"};

function showCatalog(){selectedList.replaceChildren();const heading=document.createElement('h3');heading.textContent='Günün programı · '+plan[day].length;selectedList.append(heading);for(const row of plan[day])selectedList.append(catalogRow(row[0],true,row));
catalog.replaceChildren();const term=foldText(search.value.trim()),assigned=new Set(plan[day].map(row=>row[0]));for(const [g,region] of regions.entries()){const ids=names.map((_,i)=>i).filter(i=>regionIndex[i]===g&&!assigned.has(i)&&foldText(names[i]+' '+region+' '+(regionHints[region]||'')).includes(term));if(!ids.length)continue;const group=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('div');group.className='region';const map=document.createElement("span");map.className="regionMaps";map.innerHTML=muscleIcons[region];summary.append(map);const caption=document.createElement('span');caption.textContent=region+' · '+ids.length;if(regionHints[region]){const sub=document.createElement('small');sub.textContent=regionHints[region];caption.append(sub)}summary.append(caption);group.append(summary,body);catalog.append(group);function fill(){if(group.open){if(!body.children.length)for(const id of ids)body.append(catalogRow(id,false))}else body.replaceChildren()}group.open=Boolean(term)||openedGroups.has(g);fill();group.ontoggle=()=>{if(group.open)openedGroups.add(g);else openedGroups.delete(g);fill()}}if(!catalog.children.length)catalog.textContent='Eşleşen hareket yok.'}
edit.onclick=()=>{managerTitle.textContent=week[day]+' programı';message.textContent='';search.value='';showCatalog();manager.showModal()};closeManager.onclick=()=>manager.close();search.oninput=showCatalog;

const extraCardio={'Sabit kürek · orta, <100 W':5,'Merdiven ergometresi · genel':9.3,'Yüzme · yavaş serbest':5.8,'Dış bisiklet · rahat tempo':4,'İp atlama · yavaş':8.8,'Su yürüyüşü · orta':4.5,'Doğa yürüyüşü · arazi':6,'Dans · aerobik, düşük etkili':5};for(const name of Object.keys(extraCardio))cardioType.add(new Option(name,name));

function paintCardioGuide(){if(!cardioGuide.open)return;const i=cardioType.selectedIndex;if(!cardioMedia[i])return;const [region,cue,src]=cardioMedia[i];if(cardioDemo.dataset.index!==String(i)){cardioDemo.src='data:image/gif;base64,'+cardioGifs[src];cardioDemo.dataset.index=i}cardioDemo.alt=cardioType.selectedOptions[0].text;cardioMuscles.textContent=region;cardioCue.textContent=cue}cardioGuide.ontoggle=paintCardioGuide;const profileKey=user=>'drain-profile-v1-'+user;

function profileData(user=person.value){return JSON.parse(localStorage.getItem(profileKey(user))||'{"photo":"","weights":[]}')}

function displayProfile(){const data=profileData();profileMetrics(data);paintMeasures(data);ageYears.value=data.age||'';heightCm.value=data.height||'';reportOptions();initial.textContent=person.selectedOptions[0].text[0];avatar.hidden=!data.photo;if(data.photo)avatar.src=data.photo;else avatar.removeAttribute('src');massHistory.replaceChildren();for(const row of [...data.weights].sort((a,b)=>b.date.localeCompare(a.date))){const item=document.createElement('div'),value=document.createElement('strong'),date=document.createElement('span');item.className='massEntry';date.textContent=new Date(row.date+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});value.textContent=row.kg.toLocaleString('tr-TR')+' kg';item.append(date,value);massHistory.append(item)}}
weightForm.onsubmit=e=>{e.preventDefault();const raw=weightInput.value.trim(),kg=Number(raw.replace(',','.'));if(!/^\d{1,3}([.,]\d{1,2})?$/.test(raw)||kg<=0){massStatus.textContent='Kiloyu 69,5 gibi gir.';return}const data=profileData();data.weights.push({date:isoDay(new Date()),kg,at:new Date().toISOString()});try{localStorage.setItem(profileKey(person.value),JSON.stringify(data));weightInput.value='';massStatus.textContent='Ölçüm kaydedildi.';displayProfile()}catch{massStatus.textContent='Ölçüm saklanamadı. Depolama alanını kontrol et.'}};
photoInput.onchange=async()=>{const file=photoInput.files[0],user=person.value;if(!file)return;const url=URL.createObjectURL(file);try{const picture=new Image();picture.src=url;await picture.decode();const canvas=document.createElement('canvas');canvas.width=canvas.height=240;const size=Math.min(picture.width,picture.height);canvas.getContext('2d').drawImage(picture,(picture.width-size)/2,(picture.height-size)/2,size,size,0,0,240,240);const data=profileData(user);data.photo=canvas.toDataURL('image/jpeg',.84);localStorage.setItem(profileKey(user),JSON.stringify(data));displayProfile();photoStatus.textContent='Fotoğraf kaydedildi.'}catch{photoStatus.textContent='Fotoğraf saklanamadı. JPEG veya PNG deneyebilirsin.'}finally{URL.revokeObjectURL(url);photoInput.value=''}};
previousWeek.onclick=()=>{weekOffset--;render()};followingWeek.onclick=()=>{weekOffset++;render()};thisWeek.onclick=()=>{weekOffset=0;day=todayIndex;render()};

function syncDay(){const now=new Date();if(isoDay(now)===isoDay(today))return;today=now;todayIndex=(now.getDay()+6)%7;weekOffset=0;day=todayIndex;render()}
window.addEventListener('pageshow',syncDay);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncDay()});setInterval(syncDay,15000);

function preferences(user){const out={};for(let i=0;i<names.length;i++){const value=localStorage.getItem(key+'-pref-'+user+'-'+i);if(value)out[i]=JSON.parse(value)}return out}
download.onclick=()=>{const rows=records.filter(r=>r.user===person.value);const url=URL.createObjectURL(new Blob([JSON.stringify({format:'drain-2',user:person.value,account,rows,profile:profileData(),plan:readPlan(),prefs:preferences(person.value)})],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='DRAIN-'+person.selectedOptions[0].text+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)};
upload.onchange=async()=>{try{const data=JSON.parse(await upload.files[0].text()),num=x=>Number.isFinite(x)&&x>=0;
if(!['drain-2','setdas-1'].includes(data.format)||typeof data.user!=='string'||!Array.isArray(data.rows))throw Error();
const originUser=data.user;if(data.rows.some(r=>!r||r.user!==originUser))throw Error();data.user=person.value;data.rows=data.rows.map(r=>({...r,user:person.value}));const next=[...records];for(const r of data.rows){if(!r||r.user!==data.user||!Number.isInteger(r.id)||!names[r.id]||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||!num(r.kg)||!(r.seat===null||Number.isInteger(r.seat)&&r.seat>=1&&r.seat<=7)||!(r.sets===null||Array.isArray(r.sets)&&r.sets.every(s=>s&&num(s.kg)&&Number.isInteger(s.reps)&&s.reps>0)))throw Error();
if(!next.some(v=>v.user===r.user&&v.id===r.id&&v.date===r.date))next.push(r)}
// Validate before importing. Repeating an import merges only missing entries.
if(data.format==='drain-2'){
const p=data.profile;if(!p||!Array.isArray(p.weights)||typeof p.photo!=='string'||(p.photo&&!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(p.photo))||!p.weights.every(w=>w&&/^\d{4}-\d{2}-\d{2}$/.test(w.date)&&Number.isFinite(w.kg)&&w.kg>0&&typeof w.at==='string'))throw Error();
if(!Array.isArray(data.plan)||data.plan.length!==7||!data.plan.every(day=>Array.isArray(day)&&day.every(r=>Array.isArray(r)&&Number.isInteger(r[0])&&names[r[0]]&&Number.isInteger(r[1])&&r[1]>0&&r[1]<=20&&/^[0-9 –-]{1,9}$/.test(r[2])&&typeof r[3]==='string'&&/^[\p{L}0-9 ·–-]*$/u.test(r[3]))))throw Error();
const local=profileData(data.user);local.measures||=[];for(const row of (p.measures||[])){if(validMeasure(row)&&!local.measures.some(x=>x.id===row.id))local.measures.push(row)}if(!local.age&&Number.isInteger(p.age)&&p.age>=1&&p.age<=120)local.age=p.age;local.height ||= Number(p.height)>0&&Number(p.height)<=300?Number(p.height):null;local.days ||= {};for(const [date,d] of Object.entries(p.days||{})){if(/^\d{4}-\d{2}-\d{2}$/.test(date)&&d&&Number.isInteger(d.cardio)&&d.cardio>=0&&d.cardio<=1440&&Number.isInteger(d.strength)&&d.strength>=0&&d.strength<=1440&&Object.hasOwn(rates,d.type))local.days[date]??=d}local.photo=local.photo||p.photo;for(const w of p.weights)if(!local.weights.some(a=>a.at===w.at&&a.kg===w.kg))local.weights.push(w);localStorage.setItem(profileKey(data.user),JSON.stringify(local));
if(!localStorage.getItem(planKey)&&!localStorage.getItem('setdas-program-v2')){localStorage.setItem(planKey,JSON.stringify(data.plan));plan=readPlan()}
for(const [id,pr] of Object.entries(data.prefs||{})){if(!/^\d+$/.test(id)||!names[Number(id)]||typeof pr?.track!=='boolean'||typeof pr?.seat!=='boolean')continue;const k=key+'-pref-'+data.user+'-'+id;if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({seat:pr.seat,track:pr.track}))}}
localStorage.setItem(key,JSON.stringify(next));const count=next.length-records.length;records.splice(0,records.length,...next);person.value=data.user;person.onchange();transfer.textContent=count+' kayıt eklendi.'}catch{transfer.textContent='Dosya okunamadı veya kayıt biçimi geçersiz.'}finally{upload.value=''}};
const rates={...extraCardio,'Koşu bandı · koşu':9,'Tempolu yürüyüş':4.8,'Sabit bisiklet · hafif':4,'Eliptik · orta':5};

function templateDays(code){const entries=ids=>ids.map(id=>[id,3,'8-12','']);if(code==='full')return [[26,22,9,3,20],[],[14,23,7,12,21],[],[42,47,8,4,20],[],[]].map(entries);if(code==='split')return [[22,7,3,9,5],[42,19,16,17,21],[],[47,8,56,46,6],[14,25,41,51,21],[],[]].map(entries);return schedule.map(rows=>rows.map(([id,...rest])=>[id===4?40:id===16?41:id,...rest]))}

function daily(){return profileData().days?.[dateOfDay()]||{cardio:0,strength:0,type:'Tempolu yürüyüş'}}

function loadDaily(){const d=daily();minutes.textContent=d.cardio+' dk';cardioTitle.textContent=d.cardio?'Kardiyo · '+d.cardio+' dk':'Kardiyo ekle';cardioType.value=d.type;beltSpeed.value=d.speed??'';beltGrade.value=d.grade??'';previewEnergy();if(d.cardio&&isBelt(d.type)&&Number.isFinite(d.speed)&&Number.isFinite(d.grade))cardioTitle.textContent+=' · '+d.speed+' km/sa · %'+d.grade;strengthMin.value=d.strength||'';strengthPane.hidden=!plan[day].length&&!d.strength;cardioPane.open=strengthPane.open=false}

function saveDaily(patch){const data=profileData();data.days ||= {};data.days[dateOfDay()]={...daily(),...patch};localStorage.setItem(profileKey(person.value),JSON.stringify(data));loadDaily()}
lessMinutes.onclick=()=>minutes.textContent=Math.max(0,parseInt(minutes.textContent)-5)+' dk';
moreMinutes.onclick=()=>minutes.textContent=Math.min(1440,parseInt(minutes.textContent)+5)+' dk';

function isBelt(type){return type==='Tempolu yürüyüş'||type==='Koşu bandı · koşu'}

function activeMET(d){if(isBelt(d.type)&&Number.isFinite(d.speed)&&Number.isFinite(d.grade)){const running=d.type==='Koşu bandı · koşu',v=d.speed*1000/60;return v*((running?.2:.1)+(running?.9:1.8)*d.grade/100)/3.5}return rates[d.type]-1}

function nudge(value,step,direction,min,max){const scale=step===0.1?10:1;return Math.max(min,Math.min(max,(Math.round(value*scale)+direction)/scale))}

function refreshWheel(input,select){const value=input.value;let custom=select.querySelector('[data-custom]');if(custom)custom.remove();if(value&&input.validity.valid&&!Array.from(select.options).some(o=>o.value===value)){custom=new Option(Number(value).toLocaleString('tr-TR')+(input===beltSpeed?' km/sa':' %'),value);custom.dataset.custom='1';select.add(custom)}select.value=value}

function syncWheels(){refreshWheel(beltSpeed,beltSpeedWheel);refreshWheel(beltGrade,beltGradeWheel)}

function bindWheel(input,select,down,up,step){select.onchange=()=>{input.value=select.value;previewEnergy()};for(const [button,direction] of [[down,-1],[up,1]])button.onclick=()=>{input.value=nudge(Number(input.value)||0,step,direction,Number(input.min),Number(input.max));previewEnergy()}}
bindWheel(beltSpeed,beltSpeedWheel,beltSpeedDown,beltSpeedUp,0.1);
bindWheel(beltGrade,beltGradeWheel,beltGradeDown,beltGradeUp,1);

function draftCardio(){return {cardio:parseInt(minutes.textContent),type:cardioType.value,speed:beltSpeed.valueAsNumber,grade:beltGrade.valueAsNumber}}

function previewEnergy(){paintCardioGuide();syncWheels();const d=draftCardio();beltFields.hidden=!isBelt(d.type);energyPreview.textContent='';if(!d.cardio)return;if(isBelt(d.type)&&!(beltSpeed.validity.valid&&beltGrade.validity.valid)){energyPreview.textContent='Hız ve eğimi gir.';return}const w=profileData().weights.filter(x=>x.date<=dateOfDay()).sort((a,b)=>b.date.localeCompare(a.date)||b.at.localeCompare(a.at))[0];energyPreview.textContent=w?'Tahmini aktif enerji · '+Math.round(w.kg*3.5/200*d.cardio*activeMET(d))+' kcal':'Tahmin için profiline kilo ölçümü ekle.'}
for(const field of [cardioType,beltSpeed,beltGrade])field.oninput=previewEnergy;
for(const btn of [moreMinutes,lessMinutes]){const adjust=btn.onclick;btn.onclick=()=>{adjust();previewEnergy()}}
saveMinutes.onclick=()=>{const d=draftCardio();if(d.cardio&&isBelt(d.type)&&(!beltSpeed.reportValidity()||!beltGrade.reportValidity()))return;if(!d.cardio||!isBelt(d.type)){d.speed=null;d.grade=null}saveDaily(d);if(historyReturn===dateOfDay()){const saved=historyReturn;historyReturn='';document.querySelectorAll('.dock button')[1].click();const row=[...histList.children].find(el=>el.dataset.date===saved);if(row){row.open=true;row.scrollIntoView({block:'center'})}}};
saveStrength.onclick=()=>{if(strengthMin.reportValidity())saveDaily({strength:Number(strengthMin.value)})};
heightSave.onclick=()=>{if(heightCm.value&&heightCm.reportValidity()){const p=profileData();p.height=Number(heightCm.value);localStorage.setItem(profileKey(person.value),JSON.stringify(p));heightSave.textContent='Kaydedildi'}};

function monday(date){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()-(d.getDay()+6)%7);return isoDay(d)}

function weekRange(w){const a=new Date(w+'T12:00:00'),b=new Date(a);b.setDate(b.getDate()+6);return a.toLocaleDateString('tr-TR',{day:'numeric',month:a.getMonth()===b.getMonth()?undefined:'short'})+' – '+b.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}

function reportOptions(){const p=profileData(),now=new Date(),thisMon=monday(isoDay(now));now.setDate(now.getDate()-7);const last=monday(isoDay(now));const dates=[last,thisMon,...Object.keys(p.days||{}),...records.filter(r=>r.user===person.value).map(r=>r.date)];reportWeek.replaceChildren();for(const w of [...new Set(dates.map(monday))].sort().reverse()){const option=document.createElement('option');option.value=w;option.textContent=weekRange(w);reportWeek.append(option)}reportWeek.value=thisMon;showReport();if(weeklyDetails.open)fullWeek()}

function strengthFactor(date){const logged=records.filter(r=>r.date===date&&r.user===person.value);if(!logged.length)return 2.5;let sum=0,count=0;for(const r of logged){const weight=r.sets?.length||1,met=[15,19,26,31,32,42,67,68,78,82,97,98,100].includes(r.id)?5:[24,30,36,38,39,52,53,54,79,80,83,106,107,108,109,110].includes(r.id)?3:3.5;sum+=(met-1)*weight;count+=weight}return sum/count}

function energyForDate(profile,date,hasLifts){
 const d=profile.days?.[date]||{},strength=d.strength||0,cardio=d.cardio||0;
 const weight=profile.weights.filter(x=>x.date<=date).sort((a,b)=>b.date.localeCompare(a.date)||b.at.localeCompare(a.at))[0];
 const incomplete=Boolean(hasLifts&&!strength),kg=weight?.kg;
 const kcal=kg&&(strength||cardio)?Math.round(kg*3.5/200*((strength?strengthFactor(date)*strength:0)+(cardio?activeMET(d)*cardio:0))):null;
 return {kcal,incomplete,kg,strength,cardio,weightDate:weight?.date}
}

function dailyFooter(profile,date,hasLifts){const result=energyForDate(profile,date,hasLifts),box=document.createElement('section');box.className='dailyEnergy';
const title=document.createElement('small'),total=document.createElement('strong'),note=document.createElement('p');title.textContent='GÜNÜN ÖZETİ';total.textContent=result.kcal===null?'Tahmin için veri gerekiyor':result.kcal+' kcal';note.textContent=result.kcal===null?(result.kg?'Hesap için antrenman veya kardiyo süresini kaydet.':'Bu gün veya öncesi için tarihli kilo kaydı gerekiyor.'):(result.incomplete?'Kısmi tahmin · Ağırlık antrenmanı süresi eksik.':'Toplam tahmini aktif enerji')+' · '+result.kg+' kg';box.append(title,total,note);return box}
let historyReturn='';

function openHistoricalCardio(date){const picked=new Date(date+'T12:00:00');weekOffset=Math.round((Date.parse(monday(date))-Date.parse(monday(isoDay(today))))/604800000);day=(picked.getDay()+6)%7;document.querySelector('.dock button').click();render();historyReturn=date;cardioPane.open=true;cardioPane.scrollIntoView({block:'center'})}

function showReport(){const w=reportWeek.value,p=profileData(),rows=records.filter(r=>r.user===person.value&&monday(r.date)===w),days=Object.entries(p.days||{}).filter(([date])=>monday(date)===w);let cardio=0,strength=0,kcal=0,estimated=false,missing=false;
const weekDates=[...new Set([...rows.map(r=>r.date),...days.map(([date])=>date)])].sort();
const dayLines=[];for(const date of weekDates){const result=energyForDate(p,date,rows.some(r=>r.date===date));cardio+=result.cardio;strength+=result.strength;if(result.kcal!==null){estimated=true;kcal+=result.kcal}if(result.kcal===null||result.incomplete)missing=true;dayLines.push(new Date(date+'T12:00:00').toLocaleDateString('tr-TR',{weekday:'short',day:'numeric',month:'short'})+' · '+(result.kcal===null?'Veri eksik':result.kcal+' kcal'+(result.incomplete?' (kısmi)':'')))}
const sets=rows.reduce((n,r)=>n+(r.sets?.length||0),0),active=new Set([...rows.map(r=>r.date),...days.filter(([,d])=>d.cardio||d.strength).map(([date])=>date)]);const sessions=days.filter(([,d])=>d.started).sort(([a],[b])=>a.localeCompare(b)).map(([date,d])=>date.split('-').reverse().slice(0,2).join('.')+' · '+sessionLine(d));const lines=active.size?[active.size+' aktif gün',...sessions,rows.length?rows.length+' hareket kaydı':'',sets?sets+' kayıtlı set':'',cardio?cardio+' dk kardiyo':'',strength?strength+' dk ağırlık çalışması':'',estimated?'Haftalık tahmini aktif enerji · '+kcal+' kcal':'',...dayLines,missing?'Eksik süre veya kilo kaydı olan günler toplamı kısmi bırakır.':'','Enerji tahmini süre girilen çalışmalar içindir. Güncel tarihli kilo ve aktivitenin ortalama yoğunluğu kullanılır. Ağırlık süresi kayıtlı set sayısına göre hareketlere paylaştırılır. Ağırlıklı squat/deadlift türlerinde 5, seçili vücut ağırlığı hareketlerinde 3, diğer direnç hareketlerinde 3,5 MET varsayılır.']:['Bu hafta için henüz kayıt yok.'];report.replaceChildren();for(const line of lines.filter(Boolean)){const p=document.createElement('p');p.textContent=line;report.append(p)}}
const weeklyDetails=document.createElement('details');weeklyDetails.id='weekBreakdown';const weeklyHead=document.createElement('summary');weeklyHead.textContent='Haftalık özeti görüntüle';const weekBody=document.createElement('div');weeklyDetails.append(weeklyHead,weekBody);report.after(weeklyDetails);

function fullWeek(){weekBody.replaceChildren();const p=profileData(),w=reportWeek.value;for(let i=0;i<7;i++){const date=new Date(w+'T12:00:00');date.setDate(date.getDate()+i);const iso=isoDay(date),rows=records.filter(r=>r.user===person.value&&r.date===iso),d=p.days?.[iso];if(!rows.length&&!d?.cardio&&!d?.strength&&!d?.started)continue;
const section=document.createElement('section'),title=document.createElement('h3');title.textContent=date.toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});section.append(title);const lines=[sessionLine(d),...rows.map(r=>names[r.id]+' · '+describe(r)),d?.cardio?d.type+' · '+d.cardio+' dk'+(Number.isFinite(d.speed)?' · '+d.speed+' km/sa · %'+d.grade:''):''];for(const text of lines.filter(Boolean)){const line=document.createElement('p');line.textContent=text;section.append(line)}section.append(dailyFooter(p,iso,rows.length>0));weekBody.append(section)}if(!weekBody.children.length)weekBody.textContent='Bu hafta için henüz kayıt yok.'}
weeklyDetails.ontoggle=()=>{if(weeklyDetails.open)fullWeek()};reportWeek.onchange=()=>{showReport();if(weeklyDetails.open)fullWeek()};

function validMeasure(r){return r&&typeof r.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Number.isFinite(r.fat)&&r.fat>0&&r.fat<=100&&(r.mass===null||Number.isFinite(r.mass)&&r.mass>=0)&&(!r.photo||/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(r.photo))}

function paintMeasures(data){measureDate.value ||= isoDay(new Date());measureList.replaceChildren();const rows=[...(data.measures||[])].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));for(const [i,row] of rows.entries()){const block=document.createElement('article'),label=document.createElement('strong');label.textContent=row.date.split('-').reverse().join('.')+' · %'+row.fat.toLocaleString('tr-TR')+' yağ';block.append(label);if(row.mass!=null)block.append(' · '+row.mass+' kg');if(rows[i+1]){const diff=row.fat-rows[i+1].fat,p=document.createElement('p');p.textContent='Önceki ölçüme göre '+(diff>0?'+':'')+diff.toLocaleString('tr-TR',{maximumFractionDigits:2})+' yüzde puan';block.append(p)}if(row.photo){const details=document.createElement('details'),s=document.createElement('summary'),img=new Image();s.textContent='Raporu göster';img.src=row.photo;img.alt='Diyetisyen ölçüm raporu';img.style.width='100%';details.append(s,img);block.append(details)}measureList.append(block)}}
async function reportImage(file){if(!file)return '';const url=URL.createObjectURL(file);try{const im=new Image();im.src=url;await im.decode();const scale=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*scale);c.height=Math.round(im.height*scale);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.75)}finally{URL.revokeObjectURL(url)}}
measureForm.onsubmit=async e=>{e.preventDefault();const user=person.value,row={id:crypto.randomUUID(),date:measureDate.value,fat:bodyFat.valueAsNumber,mass:fatMass.value?fatMass.valueAsNumber:null};const button=measureForm.querySelector('button');button.disabled=true;try{row.photo=await reportImage(measureFile.files[0]);const data=profileData(user);data.measures||=[];data.measures.push(row);localStorage.setItem(profileKey(user),JSON.stringify(data));if(user===person.value){measureForm.reset();paintMeasures(data);measureMsg.textContent='Ölçüm kaydedildi.'}}catch{measureMsg.textContent='Kaydedilemedi. Daha küçük bir JPEG veya fotoğrafsız kayıt deneyebilirsin.'}finally{button.disabled=false}};


function formatTime(ms){return new Date(ms).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}

function sessionLine(d){if(!d?.started)return d?.strength?d.strength+' dk ağırlık çalışması':'';return formatTime(d.started)+' – '+(d.ended?formatTime(d.ended)+' · '+d.strength+' dk':'devam ediyor')}

function finishSession(date,now){const p=profileData(),d=p.days?.[date];if(!d?.started||d.ended)return;d.ended=now;d.strength=Math.max(1,Math.round((now-d.started)/60000));localStorage.setItem(profileKey(person.value),JSON.stringify(p))}

function drawSession(){const date=dateOfDay(),d=daily(),rows=plan[day],isToday=date===isoDay(new Date());sessionBar.hidden=!rows.length&&!d.started;if(sessionBar.hidden)return;const done=rows.length&&rows.every(([id])=>history(id).some(r=>r.date===date));if(done&&d.started&&!d.ended){const last=Math.max(...records.filter(r=>r.user===person.value&&r.date===date&&rows.some(row=>row[0]===r.id)).map(r=>r.loggedAt||0));if(last>=d.started){finishSession(date,last);return drawSession()}}
sessionCaption.textContent=d.ended?'Tamamlanan antrenman':d.started?'Başlangıç · '+formatTime(d.started):'Ağırlık antrenmanı';sessionClock.textContent=d.ended?sessionLine(d):d.started?Math.floor((Date.now()-d.started)/60000)+' dk':d.strength?d.strength+' dk':'Süre takibi';startSession.hidden=!isToday||done||!!d.ended;startSession.textContent=d.started?'Antrenmanı bitir':'Antrenmana başla';strengthPane.hidden=!!d.started||(!rows.length&&!d.strength)}
startSession.onclick=()=>{const date=dateOfDay(),d=daily();if(d.started&&!d.ended){finishSession(date,Date.now());const toast=document.createElement("div");toast.className="finishToast";toast.setAttribute("role","status");toast.textContent="✓ Tebrikler, "+person.selectedOptions[0].text+"! Antrenmanın kaydedildi.";document.body.append(toast);setTimeout(()=>toast.remove(),5500)}else saveDaily({started:Date.now(),ended:null});drawSession()};
setInterval(()=>{if(!document.hidden&&tab===0&&!sessionBar.hidden)drawSession()},30000);

function dayHistory(mine){const p=profileData(),dates=[...new Set([...mine.map(r=>r.date),...Object.keys(p.days||{}).filter(x=>{const d=p.days[x];return d.strength||d.cardio||d.started})])].sort().reverse();histList.replaceChildren();
for(const date of dates){const details=document.createElement('details'),head=document.createElement('summary');head.textContent=new Date(date+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long',year:'numeric'});details.append(head);const d=p.days?.[date];for(const line of [sessionLine(d),d?.cardio?[d.type,d.cardio+' dk',Number.isFinite(d.speed)?d.speed+' km/sa':'',Number.isFinite(d.grade)?'%'+d.grade+' eğim':''].filter(Boolean).join(' · '):''])if(line){const p=document.createElement('p');p.textContent=line;details.append(p)}
for(const r of mine.filter(x=>x.date===date)){const line=document.createElement('div'),name=document.createElement('strong'),v=document.createElement('p');name.textContent=names[r.id];v.textContent=(r.sets?.length?r.sets.length+' set · ':'')+describe(r);line.append(name,v);details.append(line)}const editCardio=document.createElement('button');editCardio.textContent=d?.cardio?'Kardiyoyu düzenle':'+ Kardiyo ekle';editCardio.onclick=()=>openHistoricalCardio(date);details.dataset.date=date;details.append(editCardio,dailyFooter(p,date,mine.some(r=>r.date===date)));histList.append(details)}if(!dates.length)histList.textContent='Kaydettiğin antrenmanlar burada gün gün görünecek.'}
const identity=document.querySelector('.identity').closest('article'),weekSection=report.closest('article'),heightSection=heightCm.closest('article'),measureSection=measureForm.closest('article'),weightSection=weightForm.closest('article'),backup=download.closest('details');
profilePanel.querySelector('h1').remove();identity.querySelector('small').textContent='SPORCU PROFİLİ';profilePanel.prepend(identity);identity.after(weekSection);
const stats=document.createElement('div');stats.className='bodyStats';identity.after(stats);

function profileMetrics(data){stats.replaceChildren();const latest=[...data.weights].sort((a,b)=>b.at.localeCompare(a.at))[0],fat=[...(data.measures||[])].sort((a,b)=>b.date.localeCompare(a.date))[0];for(const [label,value] of [['Boy',data.height?data.height+' cm':'—'],['Kilo',latest?latest.kg+' kg':'—'],['Yağ oranı',fat?'%'+fat.fat:'—']]){const cell=document.createElement('div'),v=document.createElement('strong'),l=document.createElement('small');v.textContent=value;l.textContent=label;cell.append(v,l);stats.append(cell)}}
const measurements=document.createElement('details');measurements.innerHTML='<summary>Vücut ölçümleri</summary>';weekSection.after(measurements);measurements.append(heightSection,weightSection,measureSection);backup.append(offlineState);backup.firstElementChild.textContent='Veriler ve uygulama';profilePanel.append(backup);
const ageLabel=document.createElement('label');ageLabel.innerHTML='Yaş (yıl) <input id="ageYears" type="number" min="1" max="120" step="1" inputmode="numeric">';heightSave.before(ageLabel);heightSave.textContent='Bilgileri kaydet';heightSave.onclick=()=>{if(!heightCm.reportValidity()||!ageYears.reportValidity())return;const p=profileData();if(heightCm.value)p.height=Number(heightCm.value);if(ageYears.value)p.age=Number(ageYears.value);localStorage.setItem(profileKey(person.value),JSON.stringify(p));profileMetrics(p);heightSave.textContent='Kaydedildi'};
const clockManual=strengthPane;sessionBar.after(clockManual);
let tab=0;

function panel(){displayProfile();training.hidden=tab!==0;histPanel.hidden=tab!==1;profilePanel.hidden=tab!==2;
const mine=records.filter(r=>r.user===person.value).sort((a,b)=>b.date.localeCompare(a.date));profileName.textContent=person.selectedOptions[0].text;identity.querySelector('small').textContent=(account?.program||'Sporcu profili').toLocaleUpperCase('tr');profileStats.textContent=new Set(mine.map(r=>r.date)).size+' antrenman günü · '+mine.length+' hareket kaydı';const days=profileData().days||{},monday=new Date();monday.setDate(monday.getDate()-(monday.getDay()+6)%7);const start=isoDay(monday),end=isoDay(new Date()),active=new Set([...mine.map(r=>r.date),...Object.keys(days).filter(d=>days[d].cardio||days[d].strength)].filter(d=>d>=start&&d<=end));weekStrip.replaceChildren();for(let i=0;i<7;i++){const dt=new Date(monday);dt.setDate(dt.getDate()+i);const date=isoDay(dt),el=document.createElement('span');el.textContent=['P','S','Ç','P','C','C','P'][i];el.className=active.has(date)?'logged':'';el.title=date+(active.has(date)?' · kayıt var':'');weekStrip.append(el)}dayHistory(mine);}
document.querySelectorAll('.dock button').forEach((button,index)=>button.onclick=()=>{tab=index;document.querySelectorAll('.dock button').forEach((b,i)=>i===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));panel();window.scrollTo(0,0)});
const programNames={max:'Hipertrofi Max',full:'Tüm Vücut',split:'Üst / Alt Vücut',keep:'Kişisel program'};
const keepPlan=Boolean(known||localStorage.getItem(planKey)||localStorage.getItem('setdas-program-v2'));
if(keepPlan){setupPlan.add(new Option('Mevcut programımı koru','keep'),0);setupPlan.value='keep'}

function previewPlan(){const rows=setupPlan.value==='keep'?plan:templateDays(setupPlan.value);planPreview.textContent=rows.map((d,i)=>d.length?week[i]:null).filter(Boolean).join(' · ')}
setupPlan.onchange=previewPlan;welcomeLogo.src=document.querySelector('.brandmark').src;
beginSetup.onclick=()=>{intro.hidden=true;setup.hidden=false;const p=profileData();givenName.value=known?person.selectedOptions[0].text:'';setupHeight.value=p.height||'';setupAge.value=p.age||'';setupWeight.value=[...p.weights].sort((a,b)=>b.at.localeCompare(a.at))[0]?.kg||'';previewPlan();givenName.focus()};
setup.onsubmit=e=>{e.preventDefault();const name=givenName.value.trim();if(!name){givenName.focus();return}try{const p=profileData(),date=isoDay(new Date()),at=new Date().toISOString();p.height=setupHeight.valueAsNumber;p.age=setupAge.valueAsNumber;const kg=setupWeight.valueAsNumber;if(!p.weights.some(w=>w.date===date&&w.kg===kg))p.weights.push({date,at,kg});if(setupFat.value){p.measures||=[];if(!p.measures.some(m=>m.date===date&&m.fat===setupFat.valueAsNumber))p.measures.push({id:crypto.randomUUID(),date,fat:setupFat.valueAsNumber,mass:null,photo:''})}const choice=setupPlan.value,newPlan=choice==='keep'?plan:templateDays(choice);const sameMax=JSON.stringify(newPlan)===JSON.stringify(templateDays('max'));const nextAccount={id:userId,name,program:choice==='keep'&&sameMax?'Hipertrofi Max':programNames[choice]};localStorage.setItem(profileKey(userId),JSON.stringify(p));localStorage.setItem(planKey,JSON.stringify(newPlan));localStorage.setItem(accountKey,JSON.stringify(nextAccount));account=nextAccount;plan=newPlan;person.options[0].text=name;welcome.close();render()}catch{setupError.textContent='Profil kaydedilemedi. Depolama alanını kontrol et.'}};
welcome.oncancel=e=>{if(!account)e.preventDefault()};if(!account)welcome.showModal();
person.onchange=()=>{measureForm.reset();measureMsg.textContent='';weightInput.value=massStatus.textContent=photoStatus.textContent='';panel();localStorage.setItem(key+'-user',person.value);render()};render();
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offlineState.textContent='Çevrimdışı kullanıma hazır'}).catch(()=>{offlineState.textContent='Çevrimdışı kurulum tamamlanamadı. İnternet açıkken tekrar aç.'})}else offlineState.textContent='Bu tarayıcı çevrimdışı kurulumu desteklemiyor.';

if('serviceWorker' in navigator){
 const hadController=!!navigator.serviceWorker.controller;
 let reloadPending=false,edited=false;
 document.addEventListener('input',()=>{edited=true});
 document.addEventListener('submit',()=>{edited=false});
 function applyUpdate(){if(!reloadPending)return;if(edited){if(document.querySelector('#applyUpdate'))return;const button=document.createElement('button');button.id='applyUpdate';button.textContent='Yeni sürümü aç';button.onclick=()=>location.reload();document.querySelector('header').after(button)}else location.reload()}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController){reloadPending=true;applyUpdate()}});
 async function checkUpdate(){try{const reg=await navigator.serviceWorker.getRegistration();if(reg&&navigator.onLine)await reg.update()}catch{}}
 window.addEventListener('online',checkUpdate);document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate()});setInterval(()=>{if(!document.hidden)checkUpdate()},60000);checkUpdate()
}
if(new URLSearchParams(location.search).get('view')==='weekly'){document.querySelectorAll('.dock button')[2].click();report.scrollIntoView({block:'center'})}