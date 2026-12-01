const $=id=>document.getElementById(id);
let lang=0;
const U={
ru:{sos:'Экстренные службы — нажмите, чтобы позвонить',n101:'Пожарные и спасатели',n102:'Полиция (в том числе ДТП)',n103:'Скорая помощь',n104:'Аварийная газовая служба',n112:'Единая служба спасения',hi:'Здравствуйте, уважаемый(-ая) {n}!',ask:'Как к вам обращаться? Регистрация не нужна, имя хранится только на этом устройстве.',nph:'Ваше имя',nsave:'Сохранить',nme:'Представиться',road:'Дальше: расширение до 1000 слов вместе с сурдопереводчиками и сообществом глухих, затем — реальный жестовый язык.',rempty:'Введите текст выше',nodict:'нет в словаре',rph:'Например: мне нужна помощь',revn:'Введите слова — приложение покажет, какие жесты нужно показать.',rev:'Текст → жесты (обратный перевод)',s3:'Читайте текст справа',s2:'Покажите жест и держите 1 секунду',s1:'Откройте камеру',t:'Жесты ⇄ текст',sub:'Прототип: перевод жестов в текст и текста в жесты — для людей с нарушением слуха и речи.',cam0:'Камера выключена',open:'Открыть камеру',on:'Камера включена',txt:'Текст',ph:'Здесь появится текст…',fin:'Завершить предложение',clr:'Очистить',srch:'Поиск',sph:'Текст для поиска',go:'Искать в Google',dict:'Словарь: 100 слов ⇄ 100 жестов',flt:'Найти слово',note:'Одна рука — 12 частых слов. Две руки: левая выбирает тему (8 тем), правая — слово (по 11 в теме). Уберите руки на 2 секунды — предложение закончится. Нажмите на слово, чтобы добавить его без камеры. Это учебный код-словарь, а не настоящий жестовый язык.',nohand:'Руки не видны',unk:'Жест не из списка',show:'Покажите руки',load:'Загрузка модели…',nomodel:'Модель руки не загрузилась. Пользуйтесь словарём ниже.',nocam:'Браузер не даёт доступ к камере. Откройте файл в Chrome или ссылку в отдельной вкладке.',err:'Ошибка',deny:'Доступ к камере запрещён. Разрешите камеру значком рядом с адресом и обновите страницу.',nf:'Камера не найдена.',busy:'Камеру занимает другое приложение. Закройте его.',L:'левая',R:'правая',one:'одна рука',tm:'Таймер',words:'слов',hands:'2 руки'},
ky:{sos:'Шашылыш кызматтар — чалуу үчүн басыңыз',n101:'Өрт өчүрүү жана куткаруу',n102:'Милиция (ЖКК да)',n103:'Тез жардам',n104:'Газ аварияллык кызматы',n112:'Бирдиктүү куткаруу кызматы',hi:'Саламатсызбы, урматтуу {n}!',ask:'Сизге кандай кайрылабыз? Каттоо керек эмес, ат ушул түзмөктө гана сакталат.',nph:'Атыңыз',nsave:'Сактоо',nme:'Таанышуу',road:'Андан ары: сурдокотормочулар жана дүлөйлөр коомчулугу менен 1000 сөзгө чейин кеңейтүү, анан — чыныгы жест тили.',rempty:'Жогоруда текст жазыңыз',nodict:'сөздүктө жок',rph:'Мисалы: мага жардам керек',revn:'Сөздөрдү жазыңыз — кандай жесттерди көрсөтүү керектиги чыгат.',rev:'Текст → жесттер (тескери котормо)',s3:'Текстти оң жактан окуңуз',s2:'Жестти көрсөтүп, 1 секунд кармаңыз',s1:'Камераны ачыңыз',t:'Жесттер ⇄ текст',sub:'Прототип: жесттерди текстке, текстти жесттерге которуу — угуусу жана сүйлөөсү бузулган адамдар үчүн.',cam0:'Камера өчүк',open:'Камераны ачуу',on:'Камера күйгүзүлгөн',txt:'Текст',ph:'Бул жерде текст пайда болот…',fin:'Сүйлөмдү аяктоо',clr:'Тазалоо',srch:'Издөө',sph:'Издөө үчүн текст',go:'Google\'да издөө',dict:'Сөздүк: 100 сөз ⇄ 100 жест',flt:'Сөз табуу',note:'Бир кол — 12 көп колдонулган сөз. Эки кол: сол кол теманы (8 тема), оң кол сөздү (темада 11) тандайт. Колуңузду 2 секундга алып салсаңыз, сүйлөм аяктайт. Камерасыз кошуу үчүн сөздү басыңыз. Бул окуу код-сөздүгү, чыныгы жест тили эмес.',nohand:'Колдор көрүнбөйт',unk:'Жест тизмеде жок',show:'Колдоруңузду көрсөтүңүз',load:'Модель жүктөлүүдө…',nomodel:'Колду таануу модели жүктөлгөн жок. Төмөнкү сөздүктү колдонуңуз.',nocam:'Браузер камерага жол бербейт. Файлды Chrome\'до же шилтемени өзүнчө өтмөктө ачыңыз.',err:'Ката',deny:'Камерага тыюу салынган. Даректин жанындагы белги аркылуу уруксат берип, баракты жаңыртыңыз.',nf:'Камера табылган жок.',busy:'Камераны башка колдонмо ээлеп турат. Аны жабыңыз.',L:'сол',R:'оң',one:'бир кол',tm:'Таймер',words:'сөз',hands:'2 кол'}};
const u=k=>U[lang?'ky':'ru'][k];
// формы кисти: большой, указательный, средний, безымянный, мизинец
const SH={A:'00000',B:'11111',C:'01000',D:'01100',E:'01110',F:'01111',G:'10000',H:'00001',I:'01001',J:'10001',K:'11000',M:'11001'};
const INV=Object.fromEntries(Object.entries(SH).map(([a,b])=>[b,a]));
const SHN={A:['кулак','муштум'],B:['открытая ладонь','ачык алакан'],C:['указательный','сөөмөй'],D:['два пальца','эки манжа'],E:['три пальца','үч манжа'],F:['четыре пальца','төрт манжа'],G:['большой палец','баш бармак'],H:['мизинец','чыпалак'],I:['указательный + мизинец','сөөмөй + чыпалак'],J:['большой + мизинец','баш бармак + чыпалак'],K:['большой + указательный','баш бармак + сөөмөй'],M:['большой + указательный + мизинец','баш бармак + сөөмөй + чыпалак']};
const RIGHT=['A','B','C','D','E','F','G','H','I','J','K'];
const P=s=>s.split(';').map(x=>x.split('|'));
const SING={A:['да','ооба'],B:['здравствуйте','саламатсызбы'],C:['мне','мага'],D:['нужна','керек'],E:['помощь','жардам'],F:['нет','жок'],G:['хорошо','жакшы'],H:['спасибо','рахмат'],I:['где','кайда'],J:['позвонить','чалыңыз'],K:['до свидания','кош болуңуз'],M:['сколько','канча']};
const CATS=[
{l:'A',n:['Здоровье и помощь','Ден соолук жана жардам'],w:P('болит|ооруйт;больница|оорукана;врач|дарыгер;скорая|тез жардам;лекарство|дары;аптека|дарыкана;температура|дене табы;опасно|коркунучтуу;срочно|шашылыш;полиция|милиция;пожар|өрт')},
{l:'B',n:['Люди','Адамдар'],w:P('я|мен;ты|сен;он, она|ал;мы|биз;вы|силер;мама|эне;папа|ата;ребёнок|бала;друг|дос;семья|үй-бүлө;учитель|мугалим')},
{l:'C',n:['Действия','Аракеттер'],w:P('хочу|каалайм;могу|жасай алам;иду|барам;прихожу|келем;смотрю|карайм;ем|жейм;пью|ичем;сплю|уктайм;работаю|иштейм;учусь|окуйм;жду|күтөм')},
{l:'D',n:['Места','Жайлар'],w:P('дом|үй;школа|мектеп;магазин|дүкөн;банк|банк;остановка|аялдама;автобус|автобус;такси|такси;офис|кеңсе;суд|сот;туалет|ажаткана;улица|көчө')},
{l:'E',n:['Время и числа','Убакыт жана сандар'],w:P('сегодня|бүгүн;завтра|эртең;вчера|кечээ;сейчас|азыр;утро|эртең менен;вечер|кеч;ночь|түн;один|бир;два|эки;три|үч;десять|он')},
{l:'F',n:['Чувства','Сезимдер'],w:P('рад|кубанычтамын;грустно|капамын;страшно|коркомун;злюсь|ачуум келет;устал|чарчадым;голоден|ачмын;хочу пить|суусадым;холодно|суук;жарко|ысык;понимаю|түшүнөм;не понимаю|түшүнбөйм')},
{l:'G',n:['Общение','Баарлашуу'],w:P('пожалуйста|сураныч;извините|кечиресиз;повторите|кайталаңыз;медленнее|жайыраак;напишите|жазыңыз;подождите|күтүңүз;подскажите|айтып бериңиз;согласен|макулмун;не согласен|макул эмесмин;ещё|дагы;всё|баары')},
{l:'H',n:['Документы и услуги','Документтер жана кызматтар'],w:P('паспорт|паспорт;справка|маалымкат;заявление|арыз;деньги|акча;оплата|төлөм;билет|билет;адрес|дарек;телефон|телефон;имя|аты;документ|документ;переводчик|котормочу')}
];

const EMO={'да':'✅','здравствуйте':'👋','мне':'🙋','нужна':'🤲','помощь':'🆘','нет':'❌','хорошо':'👍','спасибо':'🙏','где':'📍','позвонить':'📞','до свидания':'👋','сколько':'🔢','болит':'🤕','больница':'🏥','врач':'🧑‍⚕️','скорая':'🚑','лекарство':'💊','аптека':'🏪','температура':'🌡️','опасно':'⚠️','срочно':'⏰','полиция':'🚓','пожар':'🔥','я':'🙋','ты':'👉','он, она':'🧑','мы':'👥','вы':'🫵','мама':'👩','папа':'👨','ребёнок':'🧒','друг':'🤝','семья':'👪','учитель':'🧑‍🏫','хочу':'💭','могу':'💪','иду':'🚶','прихожу':'🏃','смотрю':'👀','ем':'🍽️','пью':'🥤','сплю':'😴','работаю':'💼','учусь':'📚','жду':'⏳','дом':'🏠','школа':'🏫','магазин':'🛒','банк':'🏦','остановка':'🚏','автобус':'🚌','такси':'🚕','офис':'🏢','суд':'⚖️','туалет':'🚻','улица':'🛣️','сегодня':'📅','завтра':'➡️','вчера':'⬅️','сейчас':'🕐','утро':'🌅','вечер':'🌇','ночь':'🌙','один':'1️⃣','два':'2️⃣','три':'3️⃣','десять':'🔟','рад':'😊','грустно':'😢','страшно':'😨','злюсь':'😠','устал':'😩','голоден':'🍞','хочу пить':'💧','холодно':'🥶','жарко':'🥵','понимаю':'💡','не понимаю':'❓','пожалуйста':'🤲','извините':'🙇','повторите':'🔁','медленнее':'🐢','напишите':'✍️','подождите':'✋','подскажите':'💬','согласен':'🤝','не согласен':'🙅','ещё':'➕','всё':'🏁','паспорт':'🛂','справка':'📄','заявление':'📝','деньги':'💵','оплата':'💳','билет':'🎫','адрес':'📮','телефон':'📱','имя':'🏷️','документ':'📑','переводчик':'🌐'};
const COL=['#2f6fb3','#2e8b6e','#c0562f','#b08a1e','#7a5ab0','#b83a64','#2f8aa0','#6b8a2a','#8a6a4f'];
function ico(sh,sz=34){const b=SH[sh];let s=`<svg class="i" width="${sz}" height="${Math.round(sz*1.2)}" viewBox="0 0 34 41" fill="currentColor"><rect x="11" y="35" width="13" height="5" rx="2.5" opacity=".2"/><rect x="7" y="21" width="21" height="16" rx="7" opacity=".28"/>`;
 for(let i=1;i<5;i++){const x=7.5+(i-1)*5.6,up=b[i]==='1';s+=`<rect x="${x}" y="${up?4:19}" width="4.6" height="${up?22:9}" rx="2.3" opacity="${up?1:.45}"/>`}
 s+=b[0]==='1'?'<rect x="0.5" y="18" width="5" height="15" rx="2.5" transform="rotate(-35 3 26)"/>':'<rect x="5" y="25" width="7" height="7" rx="3.5" opacity=".45"/>';return s+'</svg>'}
let words=[],sents=[];
function fmt(ws){if(!ws.length)return'';let s='';ws.forEach((p,i)=>{if(i)s+=(ws[i-1]===SING.B||p===SING.H)?', ':' ';s+=p[lang]});
 s=s[0].toUpperCase()+s.slice(1);return s+(ws.some(p=>p===SING.I||p===SING.M)?'?':'.')}
function render(flash){const t=sents.map(fmt).join(' '),lv=words.map(p=>p[lang]).join(' ');
 $('out').innerHTML=(t||lv)?t+(lv?' <span class="live">'+lv+'…</span>':''):'<span class="live">'+u('ph')+'</span>';
 $('q').value=t;$('go').href='https://www.google.com/search?q='+encodeURIComponent(t);
 if(flash){const o=$('out');o.classList.remove('hit');void o.offsetWidth;o.classList.add('hit')}}
const add=p=>{words.push(p);render(true)};
function finish(){if(words.length){sents.push(words);words=[];render(true)}}
$('fin').onclick=finish;$('clr').onclick=()=>{words=[];sents=[];render()};
$('q').oninput=e=>{$('go').href='https://www.google.com/search?q='+encodeURIComponent(e.target.value)};
let tab=0;
function card(p,icons,hint,col,attr){return `<div class="wc" ${attr} style="--c:${col}"><span class="em">${EMO[p[0]]||''}</span><div class="ic">${icons}</div><b>${p[lang]}</b><small>${hint}</small></div>`}
function dict(){const f=$('flt').value.toLowerCase().trim(),names=[u('one'),...CATS.map(c=>c.n[lang])],cnts=[12,...CATS.map(c=>c.w.length)];
 $('tabs').innerHTML=f?'':names.map((n,i)=>`<button class="tb ${i===tab?'on':''}" data-tab="${i}" style="--c:${COL[i]}">${n}<small>${cnts[i]}</small></button>`).join('');
 const single=()=>Object.entries(SING).filter(([s,p])=>!f||p.join(' ').includes(f)).map(([s,p])=>card(p,ico(s,40),SHN[s][lang],COL[0],`data-s="${s}"`)).join('');
 const cat=(ci)=>{const c=CATS[ci];return c.w.map((p,i)=>[p,i]).filter(([p])=>!f||p.join(' ').includes(f)).map(([p,i])=>card(p,ico(c.l,36)+'<span>+</span>'+ico(RIGHT[i],36),SHN[c.l][lang]+' + '+SHN[RIGHT[i]][lang],COL[ci+1],`data-c="${c.l}" data-i="${i}"`)).join('')};
 let h='';
 if(f){let a=single();if(a)h+=`<div class="th">${u('one')}</div><div class="cards">${a}</div>`;CATS.forEach((c,ci)=>{const x=cat(ci);if(x)h+=`<div class="th" style="margin-top:14px">${c.n[lang]}</div><div class="cards">${x}</div>`});if(!h)h='<div class="empty">—</div>'}
 else if(tab===0)h=`<div class="cards">${single()}</div>`;
 else{const c=CATS[tab-1];h=`<div class="th">${u('L')}: ${ico(c.l,22)} ${SHN[c.l][lang]} → <b style="color:${COL[tab]}">${c.n[lang]}</b></div><div class="cards">${cat(tab-1)}</div>`}
 $('dict').innerHTML=h}
$('tabs').onclick=e=>{const b=e.target.closest('.tb');if(!b)return;tab=+b.dataset.tab;dict()};
$('dict').onclick=e=>{const w=e.target.closest('.wc');if(!w)return;add(w.dataset.s?SING[w.dataset.s]:CATS.find(c=>c.l===w.dataset.c).w[+w.dataset.i]);w.classList.remove('hit');void w.offsetWidth;w.classList.add('hit')};
$('flt').oninput=dict;
function setLang(n){lang=n;$('l0').classList.toggle('on',!n);$('l1').classList.toggle('on',!!n);document.documentElement.lang=n?'ky':'ru';
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=u(e.dataset.t));document.querySelectorAll('[data-p]').forEach(e=>e.placeholder=u(e.dataset.p));
 $('timer').textContent='⏱ '+u('tm')+' 5:00';if(!running)$('g').textContent=u('cam0');$('start').textContent=running?u('on'):u('open');
 $('cnt').textContent='✋ 100 '+u('words')+' · '+u('hands');dict();render();rev();hello()}
$('l0').onclick=()=>setLang(0);$('l1').onclick=()=>setLang(1);
$('bigico').innerHTML=ico('B',72);$('lg').innerHTML=ico('B',26);
function rev(){const q=$('rq').value.toLowerCase().replace(/[.,!?;:]/g,' ').split(/\s+/).filter(Boolean),all=[];
 Object.entries(SING).forEach(([k,p])=>all.push([p,ico(k,36),SHN[k][lang],COL[0]]));
 CATS.forEach((c,ci)=>c.w.forEach((p,i)=>all.push([p,ico(c.l,30)+'<span>+</span>'+ico(RIGHT[i],30),SHN[c.l][lang]+' + '+SHN[RIGHT[i]][lang],COL[ci+1]])));
 const find=t=>all.find(a=>a[0].some(x=>x.split(', ').includes(t)));let h='',i=0;
 while(i<q.length){let m=null,n=0;for(const k of [2,1]){if(i+k>q.length)continue;m=find(q.slice(i,i+k).join(' '));if(m){n=k;break}}
  if(m){h+=`<div class="wc" style="--c:${m[3]}"><span class="em">${EMO[m[0][0]]||''}</span><div class="ic">${m[1]}</div><b>${m[0][lang]}</b><small>${m[2]}</small></div>`;i+=n}
  else{h+=`<div class="wc nf"><b>${q[i]}</b><small>${u('nodict')}</small></div>`;i++}}
 $('rout').innerHTML=h||'<div class="empty">'+u('rempty')+'</div>'}
$('rq').oninput=rev;
let tm=null;$('timer').onclick=()=>{clearInterval(tm);let s=300;tm=setInterval(()=>{s--;$('timer').textContent='⏱ '+u('tm')+' '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s<=0){clearInterval(tm);finish()}},1000)};
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function key(l){let k=d(l[4],l[17])>d(l[3],l[17])*1.1?'1':'0';[[8,6],[12,10],[16,14],[20,18]].forEach(([t,p])=>k+=d(l[0],l[t])>d(l[0],l[p])*1.08?'1':'0');return k}
const CON=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
const cv=$('c'),cx=cv.getContext('2d');
let cur=null,since=0,armed=true,lastSeen=0,running=false;
function hud(label,word,pr){const h=$('hud');if(!word){h.classList.remove('on');return}h.classList.add('on');$('hl').textContent=label;$('hw').textContent=word;$('pr').style.width=pr*100+'%'}
function onRes(r){
 cv.width=$('v').videoWidth||640;cv.height=$('v').videoHeight||480;cx.clearRect(0,0,cv.width,cv.height);
 const now=performance.now(),hs=r.multiHandLandmarks||[];
 if(!hs.length){cur=null;armed=true;hud();$('g').textContent=u('nohand');if(lastSeen&&now-lastSeen>2000){finish();lastSeen=0}return}
 lastSeen=now;
 hs.forEach((l,n)=>{const col=n?'#fbbf24':'#38bdf8';cx.strokeStyle=col;cx.fillStyle='#fff';cx.lineWidth=3;cx.shadowColor=col;cx.shadowBlur=12;CON.forEach(([a,b])=>{cx.beginPath();cx.moveTo(l[a].x*cv.width,l[a].y*cv.height);cx.lineTo(l[b].x*cv.width,l[b].y*cv.height);cx.stroke()});l.forEach(p=>{cx.beginPath();cx.arc(p.x*cv.width,p.y*cv.height,4,0,7);cx.fill()})});
 const a=hs.map(l=>({k:INV[key(l)],x:l[0].x})).sort((p,q)=>q.x-p.x);
 let id,w=null,label;
 if(a.length===1){const s=a[0].k;id='1'+s;w=s?SING[s]:null;label=s?SHN[s][lang]:'?'}
 else{const L=a[0].k,R=a[1].k,c=CATS.find(c=>c.l===L),i=RIGHT.indexOf(R);id='2'+L+R;w=c&&i>=0?c.w[i]:null;label=(L?SHN[L][lang]:'?')+' + '+(R?SHN[R][lang]:'?')}
 if(!w){cur=null;hud();$('g').textContent=label+' — '+u('unk');return}
 $('g').textContent=a.length+' '+(a.length>1?u('hands'):u('one'));
 if(id!==cur){cur=id;since=now;armed=true}
 const pr=Math.min(1,(now-since)/1000);hud(label,w[lang],pr);
 if(pr>=1&&armed){add(w);armed=false}
}
$('start').onclick=async()=>{
 if(running)return;
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$('st').textContent=u('nocam');return}
 try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:640,height:480}});const v=$('v');v.srcObject=s;await v.play();running=true;$('ph').style.display='none';$('g').classList.add('live');$('g').textContent=u('show')}
 catch(e){$('st').textContent=u('err')+' ('+e.name+'): '+(e.name==='NotAllowedError'?u('deny'):e.name==='NotFoundError'?u('nf'):e.name==='NotReadableError'?u('busy'):e.message);return}
 if(typeof Hands==='undefined'){$('st').textContent=u('nomodel');return}
 try{$('st').textContent=u('load');
  const h=new Hands({locateFile:f=>'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/'+f});
  h.setOptions({maxNumHands:2,modelComplexity:1,minDetectionConfidence:.6,minTrackingConfidence:.5});
  h.onResults(onRes);await h.initialize();$('st').textContent='';
  const loop=async()=>{await h.send({image:$('v')});requestAnimationFrame(loop)};loop();
 }catch(e){$('st').textContent=u('nomodel')}
};
/* ---- имя пользователя (без регистрации, хранится только в браузере) ---- */
let NAME='';try{NAME=localStorage.getItem('gt_name')||''}catch(e){}
function hello(){$('hi').textContent=NAME?u('hi').replace('{n}',NAME):u('ask');$('nm').value=NAME}
$('nsave').onclick=()=>{NAME=$('nm').value.replace(/[<>&"]/g,'').trim().slice(0,40);try{localStorage.setItem('gt_name',NAME)}catch(e){}hello()};
$('nm').onkeydown=e=>{if(e.key==='Enter')$('nsave').click()};
$('nme').onclick=()=>{if(!NAME)return $('nm').focus();sents.push([['Меня зовут '+NAME,'Менин атым '+NAME]]);render(true)};
setLang(0);
