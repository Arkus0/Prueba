"use strict";
// ================= Datos =================
const PARTIES=[
 {id:'POD',n:'Podemos',s:'Podemos',c:'#8A55C9'},
 {id:'BIL',n:'EH Bildu',s:'Bildu',c:'#B9D22B'},
 {id:'ADE',n:'Adelante Andalucía',s:'Adelante',c:'#7AD9B0'},
 {id:'BNG',n:'BNG',s:'BNG',c:'#8CC8F0'},
 {id:'ERC',n:'ERC',s:'ERC',c:'#FF9419'},
 {id:'FA',n:'Frente Amplio',s:'F. Amplio',c:'#E8478F',x:'y confluencias'},
 {id:'PSOE',n:'PSOE',s:'PSOE',c:'#E5262D'},
 {id:'PNV',n:'EAJ-PNV',s:'PNV',c:'#2E9C55'},
 {id:'JUNTS',n:'Junts',s:'Junts',c:'#22C7C7'},
 {id:'CC',n:'Coalición Canaria',s:'CC',c:'#FFD60A'},
 {id:'OTR',n:'Otros',s:'Otros',c:'#B8A98E',x:'Teruel Existe, UPL, Drago…'},
 {id:'PP',n:'PP',s:'PP',c:'#2F74E8',x:'con UPN en Navarra'},
 {id:'VOX',n:'Vox',s:'Vox',c:'#6CBF3C'},
 {id:'SALF',n:'Se Acabó La Fiesta',s:'SALF',c:'#A3A9B1'},
];
const NP=PARTIES.length;
const PI=Object.fromEntries(PARTIES.map((p,i)=>[p.id,i]));
const CH='abcdefghijklmn';
const POLL_SEATS=[0,8,4,2,9,10,116,4,5,1,0,128,63,0];
// [código, nombre, comunidad, escaños, col, fila, ganador en la encuesta]
const PROV=[
 ['C','A Coruña','GA',8,0,0,'PP'],['LU','Lugo','GA',4,1,0,'PP'],['O','Asturias','AS',7,2,0,'PP'],['S','Cantabria','CB',5,3,0,'PP'],
 ['BI','Bizkaia','PV',8,4,0,'BIL'],['SS','Gipuzkoa','PV',6,5,0,'BIL'],['NA','Navarra','NC',5,6,0,'PP'],['HU','Huesca','AR',3,7,0,'PP'],
 ['L','Lleida','CT',4,8,0,'PSOE'],['GI','Girona','CT',6,9,0,'PSOE'],
 ['PO','Pontevedra','GA',7,0,1,'PP'],['OU','Ourense','GA',4,1,1,'PP'],['LE','León','CL',4,2,1,'PP'],['P','Palencia','CL',3,3,1,'PP'],
 ['BU','Burgos','CL',4,4,1,'PP'],['VI','Álava','PV',4,5,1,'PSOE'],['LO','La Rioja','RI',4,6,1,'PP'],['Z','Zaragoza','AR',7,7,1,'PP'],
 ['T','Tarragona','CT',6,8,1,'PSOE'],['B','Barcelona','CT',32,9,1,'PSOE'],
 ['ZA','Zamora','CL',3,1,2,'PP'],['VA','Valladolid','CL',5,2,2,'PP'],['SG','Segovia','CL',3,3,2,'PP'],['SO','Soria','CL',2,4,2,'PP'],
 ['TE','Teruel','AR',3,6,2,'PP'],['CS','Castellón','VC',5,7,2,'PP'],
 ['SA','Salamanca','CL',4,1,3,'PP'],['AV','Ávila','CL',3,2,3,'PP'],['M','Madrid','MD',38,3,3,'PP'],['GU','Guadalajara','CM',3,4,3,'PP'],
 ['CU','Cuenca','CM',3,5,3,'PP'],['V','Valencia','VC',16,6,3,'PP'],['PM','Illes Balears','IB',8,8,3,'PP'],
 ['CC','Cáceres','EX',4,1,4,'PP'],['TO','Toledo','CM',6,2,4,'PP'],['CR','Ciudad Real','CM',5,3,4,'PP'],['AB','Albacete','CM',4,4,4,'PP'],['A','Alicante','VC',12,5,4,'PP'],
 ['BA','Badajoz','EX',5,1,5,'PP'],['CO','Córdoba','AN',6,2,5,'PP'],['J','Jaén','AN',5,3,5,'PP'],['MU','Murcia','MC',10,4,5,'PP'],
 ['H','Huelva','AN',5,0,6,'PP'],['SE','Sevilla','AN',12,1,6,'PP'],['MA','Málaga','AN',11,2,6,'PP'],['GR','Granada','AN',7,3,6,'PP'],['AL','Almería','AN',6,4,6,'PP'],
 ['CA','Cádiz','AN',8,1,7,'PP'],
 ['CE','Ceuta','CE',1,1,8,'PP'],['ML','Melilla','ML',1,3,8,'PP'],['TF','S. C. de Tenerife','CN',7,6,8,'PSOE'],['GC','Las Palmas','CN',8,7,8,'PSOE'],
];
const NPROV=PROV.length;
const POLL_W=PROV.map(p=>CH[PI[p[6]]]).join('');
const REGIONAL={CT:['ERC','JUNTS'],PV:['BIL','PNV'],NC:['BIL'],GA:['BNG'],CN:['CC'],AN:['ADE']};
const COMM={AN:'Andalucía',AR:'Aragón',AS:'Asturias',IB:'Illes Balears',CN:'Canarias',CB:'Cantabria',CL:'Castilla y León',CM:'Castilla-La Mancha',CT:'Cataluña',VC:'Comunitat Valenciana',EX:'Extremadura',GA:'Galicia',MD:'Comunidad de Madrid',MC:'Región de Murcia',NC:'Navarra',PV:'País Vasco',RI:'La Rioja',CE:'Ceuta',ML:'Melilla'};
const LOCK=Date.UTC(2026,10,29,20,0,0); // 21:00 en Madrid: cierre de las porras
const MAJ=176, TOTAL=350;
const AVATARS=['🦊','🐙','🦉','🐧','🐸','🦄','🐻','🐼','🐯','🦁','🐢','🦖'];
const PACT_NAMES=['Pacto del Turrón','Gobierno Croqueta','Alianza Polvorón','Coalición Tupper','Pacto de la Sobremesa','Gran Coalición del Cuñado','Acuerdo del Vermú','Pacto del Roscón','Coalición Mantita y Sofá','Gobierno de la Prórroga'];
const PRESETS={ppvox:{l:'PP + Vox',si:['PP','VOX']},inv23:{l:'Investidura de 2023',si:['PSOE','FA','POD','ERC','JUNTS','BIL','PNV','BNG','CC']},gran:{l:'PP + PSOE',si:['PP','PSOE']}};
const ICONS={
 pacto:'<path d="M3 18a9 9 0 0 1 18 0"/><path d="M7.5 18a4.5 4.5 0 0 1 9 0"/><path d="M12 5v3"/>',
 porra:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
 provincias:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 ranking:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4"/><path d="M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4"/><path d="M8 20h8"/>',
 sondeos:'<path d="M3 20h18"/><path d="M6 20v-7"/><path d="M11 20V5"/><path d="M16 20v-10"/><path d="M20.5 20v-4"/>',
 noticias:'<rect x="3" y="4" width="14" height="16" rx="2"/><path d="M17 8h3v10a2 2 0 0 1-2 2"/><path d="M7 8h6M7 12h6M7 16h4"/>',
 sala:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5 5.5"/>'};
const TABS=[['pacto','Pactos'],['porra','Mi porra'],['noticias','Noticias'],['sondeos','Sondeos'],['ranking','Ranking']];
const VIEWS=TABS.map(x=>x[0]).concat(['sala']);

// ================= Utilidades =================
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=a=>a.reduce((x,y)=>x+(+y||0),0);
const clampInt=(x,a,b)=>{x=Math.round(+x);return isFinite(x)?Math.max(a,Math.min(b,x)):a};
const fmt=(n,d=1)=>Number(n).toLocaleString('es-ES',{maximumFractionDigits:d});
const reduceMotion=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function txtOn(hex){const n=parseInt(hex.slice(1),16);const r=n>>16,g=(n>>8)&255,b=n&255;return (0.299*r+0.587*g+0.114*b)>150?'#0A0F1E':'#FFFFFF'}
function hashStr(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function b64e(str){const by=new TextEncoder().encode(str);let bin='';by.forEach(b=>bin+=String.fromCharCode(b));return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const bin=atob(s);return new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0)))}
function cleanW(w){return typeof w==='string'?w.slice(0,NPROV).replace(/[^a-n-]/g,'-').padEnd(NPROV,'-'):'-'.repeat(NPROV)}
function cleanPS(ps){const o={};if(ps&&typeof ps==='object')for(const [k,a] of Object.entries(ps)){const i=+k;if(!(i>=0&&i<NPROV)||!Array.isArray(a))continue;const max=PROV[i][3];const arr=a.slice(0,NP).map(x=>clampInt(x,0,max));while(arr.length<NP)arr.push(0);const t=sum(arr);if(t>0&&t<=max)o[i]=arr}return o}
function cleanPorra(o){
  if(!o||typeof o!=='object'||!Array.isArray(o.s))return null;
  const s=o.s.slice(0,NP).map(x=>clampInt(x,0,TOTAL));while(s.length<NP)s.push(0);
  const n=String(o.n||'').trim().slice(0,24)||'Anónimo';
  const e=AVATARS.includes(o.e)?o.e:'🙂';
  const p=(typeof o.p==='number'&&o.p>=30&&o.p<=95)?Math.round(o.p*10)/10:null;
  const t=typeof o.t==='number'?o.t:0;
  return {n,e,s,p,w:cleanW(o.w),t,ps:cleanPS(o.ps)};
}
function encodePorra(p){const ps=p.ps&&Object.keys(p.ps).length?p.ps:undefined;return 'PORRA29N-'+b64e(JSON.stringify({v:1,n:p.n,e:p.e,s:p.s,p:p.p,w:p.w,t:p.t,ps}))}
function decodeAll(text){const re=/PORRA29N-([A-Za-z0-9_-]+)/g;const out=[];let m,bad=0;while((m=re.exec(text))){try{const o=cleanPorra(JSON.parse(b64d(m[1])));if(o)out.push({o,code:m[1]});else bad++}catch(e){bad++}}return {out,bad}}
function topLine(s,n=6){return PARTIES.map((P,i)=>[P.s,s[i]]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]+' '+x[1]).join(' · ')}

// ================= Lógica electoral =================
function argmax(a){let b=0;for(let i=1;i<a.length;i++)if(a[i]>a[b])b=i;return b}
function scoreOf(p,r){
  let err=0,plenos=0;
  for(let i=0;i<NP;i++){const d=Math.abs((p.s[i]||0)-(r.s[i]||0));err+=d;if(d===0&&r.s[i]>0)plenos++}
  const escp=Math.max(0,100-err);
  const win=argmax(p.s)===argmax(r.s)?10:0;
  let prov=0,provN=0;
  for(let k=0;k<NPROV;k++){const rw=r.w[k];if(rw&&rw!=='-'){provN++;if(p.w[k]===rw)prov+=2}}
  let part=0;if(r.p!=null&&p.p!=null)part=Math.max(0,Math.round(10-2*Math.abs(p.p-r.p)));
  return {total:escp+plenos*5+win+prov+part,esc:escp,err,plenos,win,prov,provN,part};
}
function largestRemainder(vals,total){
  const fl=vals.map(Math.floor);let rem=total-sum(fl);
  const order=vals.map((v,i)=>[v-Math.floor(v),i]).sort((a,b)=>b[0]-a[0]);
  for(let j=0;rem>0&&j<order.length;j++,rem--)fl[order[j][1]]++;
  return fl;
}
function scaleTo(s,total){const t=sum(s);if(!t)return POLL_SEATS.slice();return largestRemainder(s.map(x=>x*total/t),total)}
function avgSeats(pl){const a=Array(NP).fill(0);pl.forEach(p=>p.s.forEach((x,i)=>a[i]+=x/pl.length));return largestRemainder(a,TOTAL)}
function tally(seats,coal){let si=0,ab=0;PARTIES.forEach((p,i)=>{if(coal[p.id]==='si')si+=seats[i];else if(coal[p.id]==='abs')ab+=seats[i]});return {si,ab,no:sum(seats)-si-ab}}
function combos(seats){
  const idx=PARTIES.map((p,i)=>i).filter(i=>seats[i]>0);const n=idx.length;const res=[];
  for(let m=1;m<(1<<n);m++){let s=0;const mem=[];for(let b=0;b<n;b++)if((m>>b)&1){s+=seats[idx[b]];mem.push(idx[b])}
    if(s<MAJ)continue;if(mem.every(i=>s-seats[i]<MAJ))res.push({mem:mem.sort((a,b)=>seats[b]-seats[a]),s})}
  res.sort((a,b)=>a.mem.length-b.mem.length||b.s-a.s);return res;
}
const HEMI=(()=>{const rows=10,r0=.42,r1=1;const radii=[...Array(rows)].map((_,i)=>r0+(r1-r0)*i/(rows-1));const sR=sum(radii);
  const cnt=radii.map(r=>Math.floor(TOTAL*r/sR));let rem=TOTAL-sum(cnt);for(let i=rows-1;rem>0;i=(i-1+rows)%rows){cnt[i]++;rem--}
  const pts=[];radii.forEach((r,i)=>{const n=cnt[i];for(let j=0;j<n;j++){const a=Math.PI*(1-j/(n-1));pts.push({a,r,x:Math.cos(a)*r,y:Math.sin(a)*r})}});
  pts.sort((p,q)=>(q.a-p.a)||(p.r-q.r));return pts})();

// ================= Música y efectos (síntesis propia, Web Audio) =================
const Snd=(()=>{
  let ctx=null,comp,master,music,fx,arpBus,delay,noiseBuf,timer=null,running=false,nextT=0,step=0;
  let wanted=!!LS.get('p29.snd',false);
  const BPM=114,S16=60/BPM/4;
  const F=m=>440*Math.pow(2,(m-69)/12);
  // Progresión propia en re menor: Dm · B♭ · F · C, más un giro a Gm/A en la segunda vuelta
  const PROG=[[50,53,57],[46,50,53],[53,57,60],[48,52,55],[50,53,57],[46,50,53],[43,46,50],[45,49,52]];
  const LEAD=[[0,74,3],[4,69,2],[6,72,2],[8,74,4],[16,70,3],[20,72,2],[22,74,2],[24,77,6],[32,77,3],[36,76,2],[38,74,2],[40,72,4],[48,70,3],[52,69,2],[54,67,2],[56,69,7]];
  function ensure(){
    if(ctx)return ctx;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    try{ctx=new AC()}catch(e){return null}
    comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;
    master=ctx.createGain();master.gain.value=.85;comp.connect(master);master.connect(ctx.destination);
    music=ctx.createGain();music.gain.value=.0001;music.connect(comp);
    fx=ctx.createGain();fx.gain.value=.55;fx.connect(comp);
    arpBus=ctx.createGain();arpBus.gain.value=1;arpBus.connect(music);
    delay=ctx.createDelay(1);delay.delayTime.value=S16*3;const fb=ctx.createGain();fb.gain.value=.33;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;
    arpBus.connect(delay);delay.connect(lp);lp.connect(fb);fb.connect(delay);const wet=ctx.createGain();wet.gain.value=.4;lp.connect(wet);wet.connect(music);
    noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    return ctx;
  }
  function env(g,t,a,peak,dec){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)}
  function tone(type,freq,t,dur,peak,dest,o={}){
    const os=ctx.createOscillator();os.type=type;os.frequency.setValueAtTime(freq,t);if(o.det)os.detune.value=o.det;
    if(o.slide)os.frequency.exponentialRampToValueAtTime(o.slide,t+dur);
    const g=ctx.createGain();env(g,t,o.a||.005,peak,dur);
    if(o.lp){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);f.Q.value=o.q||.7;os.connect(f);f.connect(g)}else os.connect(g);
    g.connect(dest);os.start(t);os.stop(t+(o.a||.005)+dur+.05);
  }
  function noise(t,dur,peak,type,freq,dest){const s=ctx.createBufferSource();s.buffer=noiseBuf;const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=freq;const g=ctx.createGain();env(g,t,.001,peak,dur);s.connect(f);f.connect(g);g.connect(dest);s.start(t);s.stop(t+dur+.05)}
  function kick(t,p){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.13);env(g,t,.002,p,.26);o.connect(g);g.connect(music);o.start(t);o.stop(t+.32)}
  function play(t,st){
    const bar=Math.floor(st/16)%8,s=st%16,ch=PROG[bar],cyc=Math.floor(st/128)%4;
    const intro=st<64;
    if(s%4===0)kick(t,intro?.5:.85);
    if(!intro&&s===14)kick(t,.45);
    if(s%4===2)noise(t,.035,.16,'highpass',7500,music);
    if(!intro&&(s===4||s===12))noise(t,.14,.26,'bandpass',1700,music);
    if(s%2===0){const r=ch[0]-12;tone('sawtooth',F(s%8===6?r+12:r),t,S16*1.7,.2,music,{lp:520,q:3})}
    if(s===0)ch.forEach(m=>{tone('triangle',F(m+12),t,S16*15,.05,music,{a:.35});tone('sawtooth',F(m+12),t,S16*15,.018,music,{a:.5,det:9,lp:1300})});
    if(!intro){const pat=[0,1,2,1,2,0,1,2];tone('square',F(ch[pat[s%8]]+24+(s>=12?12:0)),t,S16*.85,.035,arpBus,{lp:2600})}
    if(cyc>=2){const ls=st%64;for(const [ps,m,len] of LEAD)if(ps===ls){tone('triangle',F(m),t,S16*len,.11,music,{a:.02});tone('square',F(m),t,S16*len*.6,.025,arpBus,{lp:1800})}}
    if(bar===7&&s===12&&!intro)for(let i=0;i<4;i++)noise(t+i*S16/2,.06,.07+i*.03,'bandpass',2400,music);
  }
  function tick(){if(!running)return;while(nextT<ctx.currentTime+.14){play(nextT,step);nextT+=S16;step++}}
  function start(){
    if(!ensure())return false;if(ctx.state==='suspended'){try{ctx.resume()}catch(e){}}
    if(running)return true;running=true;const t=ctx.currentTime;nextT=t+.08;
    music.gain.cancelScheduledValues(t);music.gain.setValueAtTime(Math.max(music.gain.value,.0001),t);music.gain.exponentialRampToValueAtTime(.34,t+1.5);
    timer=setInterval(tick,25);tick();return true;
  }
  function pause(){if(!running||!ctx)return;running=false;clearInterval(timer);const t=ctx.currentTime;music.gain.cancelScheduledValues(t);music.gain.setValueAtTime(Math.max(music.gain.value,.0001),t);music.gain.exponentialRampToValueAtTime(.0001,t+.35)}
  function play1(name){
    if(!wanted||!ensure())return;if(ctx.state==='suspended'){try{ctx.resume()}catch(e){}}
    const t=ctx.currentTime+.01;
    switch(name){
      case 'tick':tone('triangle',F(88),t,.03,.08,fx);break;
      case 'si':tone('triangle',F(79),t,.07,.22,fx);tone('triangle',F(86),t+.06,.12,.2,fx);break;
      case 'abs':tone('triangle',F(76),t,.14,.18,fx);break;
      case 'no':tone('triangle',F(69),t,.08,.16,fx,{slide:F(64)});break;
      case 'nav':tone('sine',F(81),t,.06,.12,fx);break;
      case 'pick':tone('sine',F(84),t,.05,.14,fx);tone('sine',F(91),t+.04,.08,.1,fx);break;
      case 'save':tone('sine',F(84),t,.3,.24,fx);tone('sine',F(91),t+.13,.5,.24,fx);tone('sine',F(96),t+.26,.6,.18,fx);break;
      case 'maj':[62,66,69,74,78,81].forEach((m,i)=>tone('sawtooth',F(m),t+i*.065,.45,.1,fx,{lp:3200}));[74,78,81,86].forEach(m=>tone('triangle',F(m),t+.42,1.3,.1,fx,{a:.02}));noise(t+.42,.8,.12,'highpass',6000,fx);kickFx(t+.42);break;
      case 'down':[69,68,67,65].forEach((m,i)=>tone('sawtooth',F(m-12),t+i*.18,i===3?.6:.16,.12,fx,{lp:900}));break;
      case 'roll':for(let i=0;i<22;i++)noise(t+i*.035,.045,.04+i*.012,'bandpass',1500,fx);break;
      case 'whoosh':noise(t,.35,.12,'bandpass',900,fx);break;
    }
  }
  function kickFx(t){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(38,t+.2);env(g,t,.002,.9,.4);o.connect(g);g.connect(fx);o.start(t);o.stop(t+.5)}
  return {
    get wanted(){return wanted},
    get playing(){return running},
    setWanted(v){wanted=!!v;LS.set('p29.snd',wanted);if(wanted)start();else pause();return wanted},
    start,pause,fx:play1
  };
})();

// ================= Estado =================
let me=cleanPorra(LS.get('p29.me',null))||{n:'',e:AVATARS[Math.floor(Math.random()*AVATARS.length)],s:POLL_SEATS.slice(),p:72,w:POLL_W,t:0,ps:{}};
if(!me.ps)me.ps={};
if(me.p==null)me.p=72;
let localImports=LS.get('p29.imp',{})||{};
let localRes=LS.get('p29.res',null);
let sharedPorras=[],sharedRes=null;
let db=null,user=null,myId=null,hostOK=false,writeOK=null,conn='loading';
let ui={tab:'pacto',scen:null,coal:{},pactName:'',lastV:'idle',mapMode:null,sel:null,pick:null,sim:null,copyText:null,step:null,lastScen:null};
let resDraft=null,saving=false,pending=false,lastTicker='';

function porraOK(p){return p&&sum(p.s)===TOTAL&&String(p.n||'').trim().length>0}
function locked(){return Date.now()>=LOCK}
function validRes(r){return r&&Array.isArray(r.s)&&sum(r.s)>0}
function cleanRes(r){const s=r.s.slice(0,NP).map(x=>clampInt(x,0,TOTAL));while(s.length<NP)s.push(0);
  return {s,p:typeof r.p==='number'?r.p:null,w:cleanW(r.w),x:typeof r.x==='number'?Math.max(0,Math.min(100,r.x)):null}}
function resultsInfo(){if(validRes(sharedRes))return {r:cleanRes(sharedRes),shared:true};if(validRes(localRes))return {r:cleanRes(localRes),shared:false};return null}
function results(){const i=resultsInfo();return i?i.r:null}
function players(){
  const out=[];const src=db?sharedPorras:Object.entries(localImports).map(([id,o])=>Object.assign({id},o));
  for(const d of src){const p=cleanPorra(d);if(!p)continue;const mine=(myId&&d.id===myId)||(me.t&&p.t===me.t&&p.n===me.n.trim());out.push(Object.assign(p,{id:d.id,mine,imported:String(d.id).startsWith('imp-')}))}
  if(porraOK(me)&&me.t&&!out.some(x=>x.mine))out.push(Object.assign(cleanPorra(me),{id:'me',mine:true,localOnly:true}));
  return out;
}
function scenList(){
  const L=[];const ri=resultsInfo();
  if(ri)L.push({k:'res',l:'Resultado'+(ri.r.x!=null&&ri.r.x<100?` (${fmt(ri.r.x)} % escrutado)`:'')});
  if(EXIT.data){L.push({k:'pu',l:'A pie de urna ('+exitName()+')'});if(EXIT.data.fuentes.length>1)EXIT.data.fuentes.forEach((f,i)=>L.push({k:'pu:'+i,l:'Pie de urna '+f.f+(f.c?' · '+f.c:'')}))}
  L.push({k:'poll',l:'Media de encuestas (23-N)'});
  POLLS.filter(p=>hasSeats(p)&&p.s.PSOE!=null).forEach(p=>L.push({k:'poll:'+p.id,l:'Sondeo '+p.f+' · '+p.c}));
  const pl=players();if(pl.length>=2)L.push({k:'avg',l:'Porra media del grupo'});
  if(porraOK(me))L.push({k:'me',l:'Mi porra'});
  if(locked())pl.filter(p=>!p.mine).forEach(p=>L.push({k:'p:'+p.id,l:'Porra de '+p.e+' '+p.n}));
  return L;
}
function scenSeats(k){
  if(k==='res'){const r=results();if(r)return r.s}
  if(k==='pu'){const s=exitSeats();if(s)return s}
  if(k&&k.startsWith('pu:')){const s=exitSeats(+k.slice(3));if(s)return s}
  if(k==='avg'){const pl=players();if(pl.length)return avgSeats(pl)}
  if(k==='me'&&porraOK(me))return me.s.slice();
  if(k&&k.startsWith('poll:')){const p=POLLS.find(x=>'poll:'+x.id===k);if(p)return pollFull(p)}
  if(k&&k.startsWith('p:')){const p=players().find(x=>'p:'+x.id===k);if(p)return p.s}
  return POLL_SEATS;
}
function curScen(){const L=scenList();if(!ui.scen||!L.some(x=>x.k===ui.scen))ui.scen=L[0].k;return ui.scen}

// ================= Cabecera, ticker, menú =================
function drawClock(){try{$('#clock').textContent=new Date().toLocaleTimeString('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'})}catch(e){}}
function drawHeader(){
  const pl=players().length;const bug=$('#bug');
  bug.className='bug'+(conn==='live'?'':' off');bug.textContent=conn==='live'?'En directo':conn==='loading'?'Conectando':'En local';
  const ms=LOCK-Date.now();let cd;
  if(ms>0){const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);cd=`<span class="pill">Porras abiertas · cierran en ${d?d+' d ':''}${h} h${d?'':' '+m+' min'}</span>`}
  else cd='<span class="pill warn">Porras cerradas</span>';
  const st=conn==='live'?`<span class="pill live">${pl} ${pl===1?'porra':'porras'} en la sala</span>`:conn==='stale'?'<span class="pill warn">La sala no responde</span>':`<span class="pill">${pl} ${pl===1?'porra':'porras'}</span>`;
  $('#sub').innerHTML=`<span class="pill">Generales 29N · mayoría 176</span>${cd}${st}`;
  const r=results();
  const ex=!r&&EXIT.data?exitSeats():null;
  const lastAv=DIR.data&&DIR.data.avances.length?DIR.data.avances[DIR.data.avances.length-1]:null;
  $('#banner').innerHTML=!r&&!ex&&lastAv?`<div class="lower"><div class="tag">Participación</div><div class="body"><b class="num">${esc(lastAv.h)} · ${fmt(lastAv.v)} %</b><small class="lsub">${lastAv.v23!=null?`En 2023 a esa hora: ${fmt(lastAv.v23)} % · `:''}Ministerio del Interior</small></div></div>`:!r&&ex?`<div class="lower"><div class="tag">Pie de urna</div><div class="body"><b class="num">${esc(topLine(ex,4))}</b><small class="lsub">20:00 · ${esc(exitName())}</small></div></div>`:r?`<div class="lower"><div class="tag">${resFinal(r)?'Resultado final':'Escrutinio'}</div><div class="body"><b class="num">${r.x!=null?`${fmt(r.x)} % escrutado · `:''}${esc(topLine(r.s,3))}</b>${r.x!=null?`<div class="prog"><span style="width:${r.x}%"></span></div>`:''}</div></div>`:'';
  drawTicker();drawSnd();
  try{checkRemontada();maybeDestape();maybeCeremony();maybeOddModal();drawChatFab()}catch(e){}
}
function tickerItems(){
  const items=[];const r=results();const pl=players();
  if(r){items.push(`${resFinal(r)?'Resultado final':r.x!=null?`Escrutado ${fmt(r.x)} %`:'Escrutinio'}: ${topLine(r.s)}`);const rk=ranking().pl;if(rk[0])items.push(`Lidera la porra ${rk[0].e} ${rk[0].n} con ${rk[0].sc.total} puntos`)}
  if(DIR.data&&DIR.data.avances.length&&!r)DIR.data.avances.slice().reverse().forEach(a=>items.push(avanceTxt(a)));
  if(r){}else if(EXIT.data){items.push(`A pie de urna (${exitName()}): ${exitLine()}`);const rk=ranking().pl;if(rk[0])items.push(`Con el sondeo lidera la porra ${rk[0].e} ${rk[0].n}`);items.push(locked()?'Porras cerradas: que hable el escrutinio':'Las porras cierran a las 21:00')}
  else{items.push(`Media de encuestas: ${topLine(POLL_SEATS)}`);{const sp=POLLS.filter(p=>ppvoxOf(p));items.push(`PP + Vox suman mayoría en ${sp.filter(p=>ppvoxOf(p).m>=MAJ).length} de ${sp.length} sondeos finales; el CIS da ganador al PSOE`)}items.push(locked()?'Porras cerradas: que hable el escrutinio':'Las porras cierran el domingo a las 21:00')}
  if(NEWS.data&&NEWS.data.items)NEWS.data.items.slice(0,4).forEach(n=>items.push(n.s+': '+n.t));
  if(!locked())pl.slice(0,14).forEach(p=>items.push(`${p.e} ${p.n} ya ha entregado su porra: se destapa a las 21:00`));
  else pl.slice(0,14).forEach(p=>{let b=null;PARTIES.forEach((P,i)=>{const d=p.s[i]-POLL_SEATS[i];if(!b||Math.abs(d)>Math.abs(b.d))b={P,i,d}});
    items.push(b&&b.d!==0?`${p.e} ${p.n} da a ${b.P.s} ${p.s[b.i]} escaños, ${Math.abs(b.d)} ${b.d>0?'más':'menos'} que la encuesta`:`${p.e} ${p.n} copia la encuesta al escaño: riesgo cero`)});
  if(!pl.length)items.push('Aún no hay porras: estrena tú el ranking');
  items.push('350 escaños · mayoría absoluta en 176');
  return items;
}
function drawTicker(){
  const html=tickerItems().map(x=>`<span>${esc(x)}</span><i>◆</i>`).join('');
  if(html===lastTicker)return;lastTicker=html;const el=$('#tk');el.innerHTML=html+html;
  el.style.animationDuration=Math.max(30,Math.round(el.textContent.length*.14))+'s';
}
function drawSnd(){const b=$('#sndBtn');b.setAttribute('aria-pressed',Snd.wanted);$('#sndLbl').textContent=Snd.wanted?'Música':'Sin música';b.setAttribute('aria-label',Snd.wanted?'Quitar la música':'Poner la música')}
function drawTabs(){
  const hasRes=!!results();
  $('#tabs').innerHTML=TABS.map(([k,l])=>`<button data-act="tab" data-v="${k}"${ui.tab===k?' aria-current="page"':''} aria-label="${l}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>${l}${k==='ranking'&&hasRes&&ui.tab!=='ranking'?'<span class="dot"></span>':''}${k==='porra'&&!me.t&&!locked()&&ui.tab!=='porra'?'<span class="dot"></span>':''}</button>`).join('');
}

// ================= Pactómetro =================
let hemiEl=null;
function buildHemi(){
  const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','-1.1 -1.12 2.2 1.18');svg.setAttribute('class','hemi');svg.setAttribute('role','img');svg.setAttribute('aria-label','Hemiciclo del Congreso, 350 escaños');
  svg.innerHTML=`<defs><radialGradient id="hg" cx="50%" cy="100%" r="100%"><stop offset="0" stop-color="#FFC83D" stop-opacity=".28"/><stop offset=".7" stop-color="#FFC83D" stop-opacity=".05"/><stop offset="1" stop-color="#FFC83D" stop-opacity="0"/></radialGradient></defs>
  <path class="majarc" d="M -1.07 0 A 1.07 1.07 0 0 1 1.07 0 Z" fill="url(#hg)" stroke="#FFC83D" stroke-width=".012"/>
  <g>${HEMI.map((p,i)=>`<circle cx="${p.x.toFixed(3)}" cy="${(-p.y).toFixed(3)}" r=".028" style="--d:${(i/TOTAL*.5).toFixed(3)}s;fill:#2a3557"/>`).join('')}</g>
  <line x1="0" y1="-1.1" x2="0" y2="-.38" stroke="#FFC83D" stroke-width=".009" stroke-dasharray=".03 .022"/>
  <text id="hn" x="0" y="-.12" text-anchor="middle" font-size=".27" font-weight="800" font-style="italic" fill="#F2F4FA">350</text>
  <text id="hl" x="0" y="-.01" text-anchor="middle" font-size=".075" font-weight="700" fill="#9AA3BC" letter-spacing=".01">ESCAÑOS</text>`;
  hemiEl=svg;
}
function animateNum(el,to){
  const from=+el.getAttribute('data-v')||0;el.setAttribute('data-v',to);
  if(reduceMotion()||from===to){el.textContent=to;return}
  const t0=performance.now(),D=450;const f=now=>{const k=Math.min(1,(now-t0)/D);const e=1-Math.pow(1-k,3);el.textContent=Math.round(from+(to-from)*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);
}
function updateHemi(seats,coal,si,sweep){
  const cs=hemiEl.querySelectorAll('circle');const any=Object.values(coal).some(Boolean);let k=0;
  if(sweep&&!reduceMotion()){hemiEl.classList.add('sweep');clearTimeout(updateHemi.t);updateHemi.t=setTimeout(()=>hemiEl.classList.remove('sweep'),1100)}
  PARTIES.forEach((p,i)=>{for(let j=0;j<seats[i]&&k<TOTAL;j++){const st=coal[p.id];const c=cs[k++];c.style.fill=p.c;c.style.opacity=!any?1:st==='si'?1:st==='abs'?.42:.13}});
  while(k<TOTAL){cs[k].style.opacity=0;k++}
  hemiEl.classList.toggle('maj',si>=MAJ);
  const hn=hemiEl.querySelector('#hn');animateNum(hn,any?si:sum(seats));hn.setAttribute('fill',si>=MAJ?'#FFC83D':'#F2F4FA');
  hemiEl.querySelector('#hl').textContent=any?'SÍES · MAYORÍA 176':'ESCAÑOS';
}
function majBar(seats,coal){
  let segs='';
  PARTIES.forEach((p,i)=>{if(coal[p.id]==='si'&&seats[i])segs+=`<span style="width:${seats[i]/TOTAL*100}%;background:${p.c}"></span>`});
  PARTIES.forEach((p,i)=>{if(coal[p.id]==='abs'&&seats[i])segs+=`<span class="abs" style="width:${seats[i]/TOTAL*100}%;--c:${p.c}"></span>`});
  return `<div class="bar" aria-hidden="true">${segs}<i class="mark" style="left:${MAJ/TOTAL*100}%"></i></div><div class="barlbl"><span>0</span><b>176</b><span>350</span></div>`;
}
function verdict(t){
  if(t.si===0&&t.ab===0)return {cls:'idle',tag:'Pactómetro',big:'Arma tu pacto',small:'Toca los partidos de abajo para sumar apoyos.'};
  if(t.si>=MAJ)return {cls:'win',tag:t.si===MAJ?'¡Al límite!':'¡Habemus gobierno!',big:'Mayoría absoluta',small:`${t.si} síes: investidura en primera votación. Le sobran ${t.si-MAJ}.`};
  if(t.si>t.no)return {cls:'mid',tag:'Por los pelos',big:'Mayoría simple',small:`Más síes que noes (${t.si} a ${t.no}). Le faltan ${MAJ-t.si} para la absoluta.`};
  return {cls:'lose',tag:'Huele a repetición',big:'No suma',small:`Faltan ${MAJ-t.si} para la absoluta; en segunda votación pierde ${t.si} a ${t.no}.`};
}
function drawPacto(){
  const k=curScen();const seats=scenSeats(k);const coal=ui.coal;const t=tally(seats,coal);const v=verdict(t);
  const sweep=ui.lastScen!==k;ui.lastScen=k;
  const popped=v.cls!==ui.lastV;ui.lastV=v.cls;
  const chips=PARTIES.map((p,i)=>{if(!seats[i])return '';const st=coal[p.id]||'no';const lab=st==='si'?'Sí':st==='abs'?'Abst.':'No';
    return `<button class="pchip st-${st}" style="--c:${p.c}" data-act="cyc" data-p="${p.id}" aria-label="${esc(p.s)}, ${seats[i]} escaños, vota ${lab}. Toca para cambiar"><b>${esc(p.s)}</b><span class="n num">${seats[i]}</span><em>${lab}</em></button>`}).join('');
  const cs=combos(seats).slice(0,8).map(c=>`<button class="combo" data-act="combo" data-v="${c.mem.map(i=>PARTIES[i].id).join(',')}"><span><span class="dots">${c.mem.map(i=>`<i style="background:${PARTIES[i].c}"></i>`).join('')}</span><span class="small">${c.mem.map(i=>esc(PARTIES[i].s)).join(' + ')}</span></span><b class="num">${c.s}</b></button>`).join('');
  $('#main').innerHTML=`
  <section class="card">
    ${scqHTML(k)}<label class="lbl" for="scen">Más escenarios: sondeos y porras</label>
    <select id="scen" data-act="scen">${scenList().map(o=>`<option value="${esc(o.k)}"${o.k===k?' selected':''}>${esc(o.l)}</option>`).join('')}</select>
    <div class="hemiwrap" id="hemiSlot"></div>
    ${majBar(seats,coal)}
    <div class="tally num"><div class="si"><b>${t.si}</b><span>Sí</span></div><div><b>${t.ab}</b><span>Abst.</span></div><div><b>${t.no}</b><span>No</span></div></div>
    <div class="verdict ${v.cls}${popped?' pop':''}" aria-live="polite"><div class="vtag">${esc(ui.pactName&&v.cls!=='idle'?ui.pactName:v.tag)}</div><div class="vbody"><div class="big">${v.big}</div><div class="small">${v.small}</div></div></div>
    <div class="hint">Cada toque cambia el voto: <span>No</span>→<span>Sí</span>→<span>Abst.</span>→<span>No</span></div>
    <div class="pchips${t.si===0&&t.ab===0?' idle':''}">${chips}</div>
    <div class="presets">
      <button class="btn primary wide" data-act="loco">🎲 Pacto loco al azar</button>
      <button class="btn small" data-act="clear">Limpiar</button>
    </div>
    <div class="presets" style="margin-top:8px">${Object.entries(PRESETS).map(([key,p])=>`<button class="btn small" data-act="preset" data-v="${key}">${esc(p.l)}</button>`).join('')}</div>
    ${shareHTML(seats,coal,t,v)}
  </section>
  ${retosHTML(seats,coal)}
  <section class="card">
    <h2>Combinaciones que suman</h2>
    <p class="small muted">Mayorías absolutas mínimas con estos escaños: si quitas a cualquiera, ya no llegan a 176. Toca una para probarla.</p>
    ${cs||'<p class="muted" style="margin-top:8px">Ninguna combinación llega a 176.</p>'}
  </section>`;
  if(!hemiEl)buildHemi();$('#hemiSlot').appendChild(hemiEl);updateHemi(seats,coal,t.si,sweep);
}
function coalChange(fn,sound){
  const seats=scenSeats(curScen());const before=tally(seats,ui.coal).si;const rb=retosOf(seats,ui.coal).filter(r=>r.ok).map(r=>r.id);
  fn();const after=tally(seats,ui.coal).si;
  drawPacto();
  const na=retosOf(seats,ui.coal).filter(r=>r.ok&&!rb.includes(r.id));const won=before<MAJ&&after>=MAJ;
  if(won){Snd.fx('maj');confetti(PARTIES.filter(p=>ui.coal[p.id]==='si').map(p=>p.c));buzz([30,40,80])}
  else if(before>=MAJ&&after<MAJ)Snd.fx('down');
  else if(sound)Snd.fx(sound);
  if(na.length)setTimeout(()=>{toast('🏆 Reto conseguido: '+na[0].l);if(!won){Snd.fx('save');confetti(['#FFC83D','#3DDC97','#FFFFFF'])}},380);
}

// ================= Confeti =================
function confetti(colors){
  if(reduceMotion())return;const cv=$('#confetti');const c=cv.getContext('2d');const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=cv.width=innerWidth*dpr,H=cv.height=innerHeight*dpr;cv.style.display='block';
  const pal=colors.concat(['#FFC83D','#FFFFFF']);
  const ps=[...Array(150)].map(()=>({x:W*(.2+Math.random()*.6),y:H*.32,vx:(Math.random()-.5)*W*.02,vy:-(Math.random()*H*.02+H*.008),s:(5+Math.random()*7)*dpr,r:Math.random()*6,vr:(Math.random()-.5)*.35,c:pal[Math.floor(Math.random()*pal.length)]}));
  const t0=performance.now();let last=t0;
  const f=now=>{const dt=Math.min(32,now-last)/16;last=now;c.clearRect(0,0,W,H);
    ps.forEach(p=>{p.vy+=H*.0008*dt;p.vx*=.995;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;c.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);c.restore()});
    if(now-t0<2800)requestAnimationFrame(f);else{c.clearRect(0,0,W,H);cv.style.display='none'}};
  requestAnimationFrame(f);
}

// ================= Mapa =================
function mapHTML(ctx,w,opt){
  let h='<div class="map" role="group" aria-label="Mapa de las 52 circunscripciones">';
  PROV.forEach((p,k)=>{const pi=CH.indexOf(w[k]);const col=pi>=0?PARTIES[pi].c:null;
    const sel=(ui.pick&&ui.pick.ctx===ctx&&ui.pick.k===k)||(ctx==='view'&&ui.sel===k);
    const sub=opt&&opt.sub?opt.sub(k):p[3];const part=opt&&opt.partial&&opt.partial(k);
    h+=`<button class="tile${sel?' sel':''}${pi<0?' empty':''}${part?' partial':''}" style="grid-column:${p[4]+1};grid-row:${p[5]+1};${col?`background:${col};color:${txtOn(col)}`:''}" data-act="tile" data-ctx="${ctx}" data-k="${k}" aria-label="${esc(p[1])}, ${p[3]} escaños${pi>=0?', '+esc(PARTIES[pi].s):''}"><b>${p[0]}</b><small>${sub}</small></button>`});
  return h+'<span class="maplbl" style="grid-column:7/10;grid-row:8">Canarias</span></div>';
}
function legendHTML(w){
  const c={};for(const ch of w)if(ch!=='-')c[ch]=(c[ch]||0)+1;
  const ent=Object.entries(c).sort((a,b)=>b[1]-a[1]);const empty=[...w].filter(x=>x==='-').length;
  return `<div class="legend">${ent.map(([ch,n])=>{const P=PARTIES[CH.indexOf(ch)];return `<span><i style="background:${P.c}"></i>${esc(P.s)} <b class="num">${n}</b></span>`}).join('')}${empty?`<span class="muted">Sin elegir ${empty}</span>`:''}</div>`;
}
function pickerHTML(ctx){
  if(!ui.pick||ui.pick.ctx!==ctx)return '';const k=ui.pick.k;const p=PROV[k];
  const cur=(ctx==='me'?me.w:resDraft.w)[k];
  const opts=['PP','PSOE','VOX','FA'].concat(REGIONAL[p[2]]||[]);
  return `<div class="card picker" id="picker"><div class="row" style="justify-content:space-between"><b style="font-size:18px">${esc(p[1])}</b><span class="muted small">${p[3]} escaños · ${k+1} de ${NPROV}</span></div><div class="small muted">¿Qué partido será el más votado?</div>
  <div class="chips">${opts.map(id=>{const P=PARTIES[PI[id]];return `<button class="chip${cur===CH[PI[id]]?' on':''}" style="background:${P.c};color:${txtOn(P.c)}" data-act="pick" data-ctx="${ctx}" data-p="${id}">${esc(P.s)}</button>`}).join('')}</div>
  <div class="chips"><button class="chip ghost" data-act="pickskip" data-ctx="${ctx}">Siguiente →</button><button class="chip ghost" data-act="pick" data-ctx="${ctx}" data-p="">Sin elegir</button><button class="chip ghost" data-act="pickclose">Listo</button></div></div>`;
}
function groupW(){
  const pl=players();if(!pl.length)return '-'.repeat(NPROV);
  return PROV.map((_,k)=>{const c={};pl.forEach(p=>{const ch=p.w[k];if(ch!=='-')c[ch]=(c[ch]||0)+1});const e=Object.entries(c).sort((a,b)=>b[1]-a[1]);return e.length?e[0][0]:'-'}).join('');
}

// ================= Mi porra (asistente) =================
function miniHemi(s){let k=0,out='';PARTIES.forEach((p,i)=>{for(let j=0;j<s[i]&&k<TOTAL;j++){const pt=HEMI[k++];out+=`<circle cx="${pt.x.toFixed(2)}" cy="${(-pt.y).toFixed(2)}" r=".03" fill="${p.c}"/>`}});return `<svg viewBox="-1.05 -1.05 2.1 1.1" aria-hidden="true">${out}</svg>`}
function stepDone(n){if(n===1)return !!me.n.trim();if(n===2)return sum(me.s)===TOTAL;if(n===3)return !me.w.includes('-');return !!me.t}
function sumBarHTML(){const s=sum(me.s);const d=TOTAL-s;const ok=d===0;
  return `<div class="sumbar${ok?' ok':''}" id="sumbar"><span>Total <b class="num">${s}</b> / 350</span><span>${ok?'¡Cuadra!':d>0?`Faltan ${d}`:`Sobran ${-d}`}</span>${ok?'':'<button class="btn small" data-act="fit" style="min-height:34px">Cuadrar</button>'}</div>`}
function waMsg(){const p=Object.assign({},me,{n:me.n.trim(),t:me.t||Date.now()});return `🗳️ Mi porra del 29N (${p.n}): ${topLine(p.s,8)}\nPégala en el Pactómetro del Sofá:\n${encodePorra(p)}`}
function drawPorra(){
  const lk=locked();if(ui.step==null)ui.step=me.t?4:1;if(lk)ui.step=4;
  const names=['Tú','Escaños','Provincias','Entrega'];
  const prog=`<div class="steps" role="group" aria-label="Pasos de la porra">${names.map((s,i)=>`<button class="${i+1===ui.step?'on':''}${stepDone(i+1)?' done':''}" data-act="step" data-v="${i+1}"${lk?' disabled':''}><span></span>${i+1}. ${s}</button>`).join('')}</div>`;
  let body='',next=true,nextLbl='Siguiente';
  if(ui.step===1){
    next=!!me.n.trim();
    body=`<div class="stepttl"><h2>¿Quién eres?</h2><small>Paso 1 de 4</small></div>
    <label class="lbl" for="nick">Tu nombre en el ranking</label>
    <input id="nick" type="text" maxlength="24" autocomplete="off" placeholder="Ej.: Paco el del 5.º" value="${esc(me.n)}" data-act="nick">
    <div class="avatars" role="group" aria-label="Elige avatar">${AVATARS.map(a=>`<button data-act="avatar" data-v="${a}" aria-pressed="${me.e===a}" aria-label="Avatar ${a}">${a}</button>`).join('')}</div>`;
  }else if(ui.step===2){
    next=sum(me.s)===TOTAL;
    const rows=PARTIES.map((p,i)=>`<div class="srow"><span class="sw" style="background:${p.c}"></span><span class="sname">${esc(p.n)}${p.x?`<small>${esc(p.x)}</small>`:''}</span>
      <button data-hold="me" data-i="${i}" data-d="-1" aria-label="Quitar escaño a ${esc(p.s)}">−</button>
      <input id="s-${p.id}" class="seatin" type="text" inputmode="numeric" pattern="[0-9]*" enterkeyhint="next" maxlength="3" autocomplete="off" value="${me.s[i]}" data-act="setseat" data-i="${i}" aria-label="Escaños de ${esc(p.s)}">
      <button data-hold="me" data-i="${i}" data-d="1" aria-label="Añadir escaño a ${esc(p.s)}">+</button></div>`).join('');
    body=`<div class="stepttl"><h2>¿Cuántos escaños?</h2><small>Paso 2 de 4</small></div>
    <p class="small muted">Mueve los cuatro grandes y el resto se reparte solo: siempre suma 350. ¿Con prisa? Usa un atajo.</p>
    <div class="qchips">${PORRA_PRESETS.map(([k,l])=>`<button class="chip ghost" data-act="ppreset" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="livebox"><div id="livehemi">${miniHemi(me.s)}</div><ul class="quips" id="quips">${quipsHTML()}</ul></div>
    <div class="bigs">${BIG.map(id=>{const P=PARTIES[PI[id]];const v=me.s[PI[id]];return `<div class="bigrow" style="--c:${P.c}"><div class="bh"><b>${esc(P.n)}</b><span class="bn num" id="bn-${id}">${v}</span></div><input type="range" class="bigr" id="bg-${id}" min="0" max="${BIGMAX[id]}" step="1" value="${v}" style="--p:${Math.min(100,v/BIGMAX[id]*100)}%" data-act="big" data-p="${id}" aria-label="Escaños de ${esc(P.s)}"></div>`}).join('')}</div>
    <p class="restline small muted" id="restline">${esc(restLine())}</p>
    <p class="small muted" style="margin-top:4px">Al mover uno, se ajustan los grandes que aún no has tocado para que todo sume 350. Los pequeños se quedan como están: cámbialos en «Afinar».</p>
    <div id="oddbox">${oddCardHTML()}</div>
    <details class="fine" data-k="fine"${ui.fine?' open':''}><summary>Afinar todos los partidos uno a uno</summary>
    <div style="margin-top:10px">${sumBarHTML()}</div><div style="margin-top:6px">${rows}</div>
    <p class="small muted" style="margin-top:12px">¿Prefieres ir provincia a provincia? Reparte cada una en el <button class="btn small" data-act="gomap" style="min-height:32px;padding:4px 10px">mapa</button> del paso 3 y luego pasa la suma aquí.</p>
    <div class="row" style="margin-top:12px"><button class="btn small" data-act="frompoll">Volver a la encuesta</button><button class="btn small" data-act="zero">Todo a cero</button></div></details>`;
  }else if(ui.step===3){
    body=`<div class="stepttl"><h2>Duelos de provincias</h2><small>Paso 3 de 4</small></div>
    <p class="small muted">El mapa ya viene pintado como la encuesta. Elige quién gana en estos duelos (2 puntos por acierto) o sigue sin tocar nada.</p>
    <div class="duels">${BATTLE.map(([code,opts])=>{const k=PK[code];const p=PROV[k];const cur=me.w[k];return `<div class="duel"><div class="dh"><b>${esc(p[1])}</b><span>${p[3]} esc.</span></div><div class="dopts">${opts.map(id=>{const P=PARTIES[PI[id]];const on=cur===CH[PI[id]];return `<button class="dopt${on?' on':''}" style="--c:${P.c};--t:${txtOn(P.c)}" data-act="duel" data-k="${k}" data-p="${id}" aria-pressed="${on}">${esc(P.s)}</button>`}).join('')}</div></div>`}).join('')}</div>
    <details class="fine" data-k="mapOpen"${ui.mapOpen||ui.pick?' open':''}><summary>🗺️ Mapa de las 52 provincias</summary>
    <div id="provzone">${provZoneHTML()}</div></details>`;
  }else{
    const ok=porraOK(me);const inDb=players().some(p=>p.mine&&!p.localOnly);nextLbl=null;
    const when=me.t?new Date(me.t).toLocaleString('es-ES',{timeZone:'Europe/Madrid',weekday:'long',hour:'2-digit',minute:'2-digit'}):'';
    body=`<div class="stepttl"><h2>${lk?'Tu porra':'Participación y entrega'}</h2><small>${lk?'Cerrada':'Paso 4 de 4'}</small></div>
    ${lk?'':`<div class="row" style="justify-content:space-between;margin-top:6px"><span class="muted small">Participación final del escrutinio de Interior</span><span class="bigval num" id="partv">${fmt(me.p)} %</span></div>
    <input id="part" type="range" min="55" max="85" step="0.1" value="${me.p}" data-act="part" aria-label="Participación"><div class="partlbl" id="partlbl">${partLabel(me.p)}</div>`}
    <div class="card" style="margin-top:14px;background:rgba(6,10,23,.45)">
      <div class="summary">${miniHemi(me.s)}<div><div style="font-size:20px;font-weight:800">${me.e} ${esc(me.n.trim()||'Sin nombre')}</div><div class="small muted" style="margin-top:2px">${esc(topLine(me.s,5))}</div><div class="small muted">Participación ${fmt(me.p)} %</div></div></div>
      ${(()=>{const [pe,pl]=porraPersona(me.s);return `<div class="persona"><span class="pe">${pe}</span><div><small class="muted">Tu perfil de porrista</small><br><b>${pl}</b></div></div>`})()}
      ${porraOK(me)?'<div class="row" style="margin-top:12px"><button class="btn small" data-act="porraimg">📸 Mi porra en imagen</button></div>':''}
      ${oddCardHTML()}
      ${me.t?`<div style="margin-top:10px"><span class="done-badge">✓ ${inDb?'En la sala':'Guardada en tu móvil'} · ${esc(when)}</span></div>`:''}
    </div>
    ${lk?'<p class="small muted" style="margin-top:12px">Las porras ya están cerradas: tu porra queda como está. Mira el Ranking.</p>':`
    <p class="small muted" style="margin:12px 0 10px">${db&&writeOK!==false?'Pulsa Entregar y aparecerá en la sala para todos.':'Pulsa Entregar y mándasela al anfitrión por WhatsApp: él la mete en la sala.'} Puedes cambiarla hasta las 21:00 del domingo.</p>
    <div class="row">
      <button class="btn primary wide" data-act="save"${ok?'':' disabled'}>${inDb?'Actualizar mi porra':'Entregar mi porra'}</button>
      <a class="btn wa wide" href="${ok?'https://wa.me/?text='+encodeURIComponent(waMsg()):'#'}" target="_blank" rel="noopener"${ok?'':' aria-disabled="true" tabindex="-1"'} data-act="wa">Enviar por WhatsApp</a>
    </div>
    <div class="row" style="margin-top:8px"><button class="btn small" data-act="copycode"${ok?'':' disabled'}>Copiar código</button></div>
    ${ok?'':`<p class="small" style="color:var(--bad);margin-top:8px">${!me.n.trim()?'Te falta el nombre (paso 1). ':''}${sum(me.s)!==TOTAL?'Los escaños tienen que sumar 350 (paso 2).':''}</p>`}
    ${ui.copyText?`<label class="lbl" for="copyarea" style="margin-top:10px">No he podido copiar: mantén pulsado y copia</label><textarea id="copyarea" readonly>${esc(ui.copyText)}</textarea>`:''}`}`;
  }
  const mapc=ui.step!==4?'':lk?`<section class="card"><h2>🗺️ Mapa de las 52 provincias</h2><div id="provzone">${provZoneHTML()}</div></section>`
    :`<section class="card"><details class="fine" data-k="map4"${ui.map4||ui.pick?' open':''}><summary>🗺️ Mapa: encuesta, grupo y tus provincias</summary><div id="provzone">${provZoneHTML()}</div></details></section>`;
  const nav=lk?'':`<div class="wiznav">${ui.step>1?`<button class="btn" data-act="step" data-v="${ui.step-1}">← Atrás</button>`:''}${nextLbl?`<button class="btn primary" id="wizNext" data-act="step" data-v="${ui.step+1}"${next?'':' disabled'}>${nextLbl} →</button>`:''}</div>`;
  $('#main').innerHTML=`<section class="card">${prog}${body}</section>${nav}${mapc}`;
}
function updateSum(){const el=$('#sumbar');if(el)el.outerHTML=sumBarHTML();const n=$('#wizNext');if(n&&ui.step===2)n.disabled=sum(me.s)!==TOTAL}

// ================= Provincias =================
function modeW(m){if(m==='me')return me.w;if(m==='group')return groupW();if(m==='res'){const r=results();return r?r.w:'-'.repeat(NPROV)}return POLL_W}
function provParties(k){return ['PP','PSOE','VOX','FA'].concat(REGIONAL[PROV[k][2]]||[]).concat(['POD','SALF','OTR'])}
function psLeader(a){let b=-1,bv=0,tie=false;a.forEach((v,i)=>{if(v>bv){bv=v;b=i;tie=false}else if(v===bv&&v>0)tie=true});return tie?-1:b}
function seatsW(){return PROV.map((_,k)=>{const a=me.ps[k];if(!a)return '-';const L=psLeader(a);return L>=0?CH[L]:'-'}).join('')}
function psStats(){const ks=Object.keys(me.ps).map(Number);const tot=Array(NP).fill(0);let full=0,seats=0;ks.forEach(k=>{const a=me.ps[k];a.forEach((v,i)=>tot[i]+=v);seats+=sum(a);if(sum(a)===PROV[k][3])full++});return {full,seats,tot}}
function modeW(m){if(m==='me')return me.w;if(m==='seats')return seatsW();if(m==='group')return groupW();if(m==='res'){const r=results();return r?r.w:'-'.repeat(NPROV)}return POLL_W}
function mapOpt(m){if(m!=='seats')return null;return {sub:k=>{const a=me.ps[k];const n=PROV[k][3];if(!a)return n;const t=sum(a);return t===n?n:t+'/'+n},partial:k=>{const a=me.ps[k];return a&&sum(a)!==PROV[k][3]}}}
function mapMode(){const m=ui.mapMode;if(m)return m;return locked()?(results()?'res':(players().length?'group':'me')):'me'}
function mapBoxHTML(){
  const m=mapMode();const lk=locked();const r=results();const pl=players();const edit=m==='me'&&!lk;
  const modes=[['me','Mis ganadores'],['poll','Encuesta'],['group','Grupo'],['res','Resultado'],['seats','Mis escaños']];
  const top=`<div class="modes" role="group" aria-label="Qué mapa ver">${modes.map(([k,l])=>`<button data-act="mapmode" data-v="${k}" aria-pressed="${m===k}">${l}</button>`).join('')}</div>`;
  if(edit)return `${top}${mapHTML('me',me.w)}${legendHTML(me.w)}
    <p class="small muted" style="margin-top:8px">Toca una provincia y elige quién gana (2 puntos por acierto). Para repartir sus escaños, pasa a «Mis escaños».</p>${pickerHTML('me')}
    <div class="row" style="margin-top:12px"><button class="btn small" data-act="wpoll">Pintar como la encuesta</button><button class="btn small" data-act="wclear">Empezar de cero</button></div>`;
  const w=modeW(m);
  return `${top}
    ${m==='res'&&!r?'<p class="small muted" style="margin-top:8px">Aún no hay resultados. El anfitrión los mete en la Sala el domingo.</p>':''}
    ${m==='group'&&!pl.length?'<p class="small muted" style="margin-top:8px">Todavía no hay porras en la sala.</p>':''}
    ${m==='seats'&&!Object.keys(me.ps).length?'<p class="small muted" style="margin-top:8px">Aún no has repartido ninguna provincia: toca una para empezar.</p>':''}
    ${mapHTML('view',w,mapOpt(m))}${legendHTML(w)}
    <p class="small muted" style="margin-top:8px">${m==='seats'?'Color: quien más escaños saca en tu reparto. Número: escaños (repartidos/total si está a medias).':'Color: partido más votado. Número: escaños en juego.'} ${lk?'Toca una provincia para ver el detalle.':'Toca una provincia para repartir sus escaños.'}</p>`;
}
function psSummaryHTML(){
  if(!Object.keys(me.ps).length)return '';const st=psStats();const done=st.full===NPROV;
  return `<section class="card" id="pssum"><h2>Tu porra provincia a provincia</h2>
  <div class="row" style="justify-content:space-between"><span><b class="num" style="font-family:var(--display);font-size:28px">${st.full}</b><span class="muted"> de 52 provincias completas</span></span><span class="muted small num">${st.seats} de 350 escaños</span></div>
  <div class="mini" style="height:10px;margin-top:8px">${PARTIES.map((P,i)=>st.tot[i]?`<span style="width:${st.tot[i]/TOTAL*100}%;background:${P.c}"></span>`:'').join('')}</div>
  <p class="small" style="margin-top:8px">${esc(topLine(st.tot,8))||'—'}</p>
  <div class="row" style="margin-top:12px"><button class="btn primary wide" data-act="psuse"${done&&!locked()?'':' disabled'}>Pasar la suma a mi porra</button></div>
  <p class="small muted" style="margin-top:6px">${done?'Sustituye tus escaños nacionales por la suma de tus 52 provincias.':'Cuando completes las 52 podrás pasar la suma a tus escaños nacionales.'}</p></section>`;
}
function psRowsHTML(k){
  const a=me.ps[k]||Array(NP).fill(0);const lk=locked();
  return provParties(k).map(id=>{const i=PI[id];const P=PARTIES[i];return `<div class="srow"><span class="sw" style="background:${P.c}"></span><span class="sname">${esc(P.n)}${P.x?`<small>${esc(P.x)}</small>`:''}</span>
    <button data-hold="prov" data-i="${i}" data-d="-1" aria-label="Quitar escaño a ${esc(P.s)}"${lk?' disabled':''}>−</button>
    <input id="p-${P.id}" class="seatin" type="text" inputmode="numeric" pattern="[0-9]*" enterkeyhint="next" maxlength="2" autocomplete="off" value="${a[i]}" data-act="pset" data-i="${i}" aria-label="Escaños de ${esc(P.s)} en ${esc(PROV[k][1])}"${lk?' disabled':''}>
    <button data-hold="prov" data-i="${i}" data-d="1" aria-label="Añadir escaño a ${esc(P.s)}"${lk?' disabled':''}>+</button></div>`}).join('');
}
function psBarHTML(k){const n=PROV[k][3];const t=sum(me.ps[k]||[]);const d=n-t;
  return `<div class="sumbar${d===0?' ok':''}" id="psum"><span>Repartidos <b class="num">${t}</b> / ${n}</span><span>${d===0?'¡Cuadra!':d>0?`Faltan ${d}`:`Sobran ${-d}`}</span></div>`}
function provZoneHTML(){
  const r=results();const pl=players();
  let det='';
  if(ui.sel!=null){const k=ui.sel;const p=PROV[k];const nm=ch=>{const i=CH.indexOf(ch);return i>=0?esc(PARTIES[i].s):'—'};
    const others=pl.filter(x=>locked()&&!x.mine&&x.ps&&x.ps[k]).map(x=>`<div class="small" style="margin-top:4px"><b>${x.e} ${esc(x.n)}:</b> ${esc(topLine(x.ps[k],8))}</div>`).join('');
    const picks={};pl.filter(x=>locked()||x.mine).forEach(x=>{const ch=x.w[k];if(ch!=='-')(picks[ch]=picks[ch]||[]).push(x.e+' '+esc(x.n))});
    det=`<section class="card" id="provdet"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><h2 style="margin:0">${esc(p[1])}</h2><div class="muted small" style="margin-top:4px">${esc(COMM[p[2]])} · ${p[3]} ${p[3]===1?'escaño':'escaños'} en juego</div></div><button class="btn small" data-act="tile" data-ctx="view" data-k="${k}">Cerrar</button></div>
    <h3 style="margin-top:14px">Tus escaños en ${esc(p[1])}</h3>
    <p class="small muted" style="margin-bottom:8px">Toca un número y escríbelo, o usa + y −. Si cuadra, el que más saque queda como tu más votado aquí (lo puedes cambiar en «Mis ganadores»).</p>
    ${psBarHTML(k)}<div style="margin-top:6px" id="psrows">${psRowsHTML(k)}</div>
    <div class="row" style="margin-top:12px"><button class="btn small" data-act="provnav" data-d="-1">← Anterior</button><button class="btn primary small wide" data-act="provnav" data-d="1">Siguiente provincia →</button></div>
    <div class="row" style="margin-top:8px"><button class="btn small danger" data-act="pclear"${me.ps[k]&&!locked()?'':' disabled'}>Vaciar ${esc(p[1])}</button></div>
    <dl class="kv" style="margin-top:16px"><dt>Más votado en la encuesta</dt><dd>${nm(POLL_W[k])}</dd><dt>Tu más votado</dt><dd>${nm(me.w[k])}</dd><dt>Resultado</dt><dd>${r?nm(r.w[k]):'Esperando'}</dd></dl>
    ${others?`<h3 style="margin-top:14px">Escaños que pone el grupo</h3>${others}`:''}
    ${Object.keys(picks).length?`<h3 style="margin-top:14px">Más votado según el grupo</h3>${Object.entries(picks).map(([ch,l])=>`<div class="small" style="margin-top:4px"><b>${nm(ch)}:</b> ${l.join(', ')}</div>`).join('')}`:''}
    </section>`}
  if(mapMode()==='me'&&!locked())det='';
  return `<div id="mapbox">${mapBoxHTML()}</div>${det}${psSummaryHTML()}`;
}
function drawProv(){const z=$('#provzone');if(z)z.innerHTML=provZoneHTML();else if(ui.tab==='porra')drawPorra()}

function refreshProvLive(k){
  // Actualiza barra, mapa y resumen sin tocar las casillas donde se está escribiendo
  const a=me.ps[k];
  if(a&&sum(a)===PROV[k][3]){const L=psLeader(a);if(L>=0)me.w=me.w.slice(0,k)+CH[L]+me.w.slice(k+1)}
  saveMeLocal();
  const b=$('#psum');if(b)b.outerHTML=psBarHTML(k);
  if(ui.mapMode!=='seats')ui.mapMode='seats';
  const mb=$('#mapbox');if(mb)mb.innerHTML=mapBoxHTML();
  const old=$('#pssum');const html=psSummaryHTML();
  if(old){if(html)old.outerHTML=html;else old.remove()}else if(html){const z=$('#provzone');if(z)z.insertAdjacentHTML('beforeend',html)}
  const cl=document.querySelector('[data-act="pclear"]');if(cl)cl.disabled=!me.ps[k]||locked();
}
function setPS(k,i,v){const n=PROV[k][3];const a=(me.ps[k]||Array(NP).fill(0)).slice();a[i]=clampInt(v,0,n);if(sum(a)===0)delete me.ps[k];else me.ps[k]=a;return a[i]}

// ================= Sondeos (últimos publicados antes de la veda) =================
// Cifras tal como las recogió la prensa; [a,b] = horquilla publicada (se usa el punto medio). PP incluye UPN cuando la empresa lo suma.
const POLLS=[
 {id:'40db',f:'40dB.',c:'El País / Cadena SER',campo:'10–21 nov',n:7500,pub:23,v:{PP:31.8,PSOE:30.9,VOX:17.3,FA:5.7,POD:1.1},s:{PP:130,PSOE:124,VOX:57,FA:9,POD:0},note:'El PP incluye los 2 escaños de UPN. Frente Amplio, con sus coaliciones territoriales. Seguimiento diario hasta el 23 de noviembre.'},
 {id:'s2',f:'Sigma Dos',c:'El Mundo',campo:'16–23 nov',n:5252,pub:23,v:{PP:31.9,PSOE:28.6,VOX:17.8,FA:7.1,POD:0.6},s:{PP:[124,130],PSOE:[114,120],VOX:[58,63],FA:[11,14],POD:0,ERC:[10,12],JUNTS:[3,4],BIL:[6,7],PNV:[3,4],BNG:[2,3],ADE:[4,5],CC:1},note:'Tracking final. Frente Amplio suma la candidatura estatal (7–9) y Front Valencià (3–4).'},
 {id:'socio',f:'SocioMétrica',c:'El Español',pub:23,v:{PP:31.7,PSOE:28.7,VOX:18.4},s:{PP:[132,134],PSOE:114,VOX:63},note:'La horquilla del PP es con y sin los 2 escaños de UPN: PP + UPN + Vox suman 197.'},
 {id:'imop',f:'IMOP',c:'El Confidencial',pub:23,v:{PP:31.7,PSOE:27.4,VOX:18.3},s:{PP:131,PSOE:110,VOX:64,FA:9},note:'Vox llegó al 20 % y 72 escaños en oleadas anteriores.'},
 {id:'nc',f:'NC Report',c:'La Razón',pub:23,v:{},s:{PP:[130,133],PSOE:[108,111],VOX:[64,66]},note:'Solo se publicaron horquillas de los tres primeros.'},
 {id:'dym',f:'DYM',c:'20minutos',pub:23,v:{},s:{PP:[132,139],PSOE:[107,114],VOX:[58,64]},note:'La horquilla más ancha del día: PP + Vox entre 190 y 203.'},
 {id:'gad3',f:'GAD3',c:'ABC',campo:'16–19 nov',n:1501,pub:22,v:{PP:31.1,PSOE:28.4,VOX:18.1},s:{PP:131,PSOE:110,VOX:63,FA:14},note:'Frente Amplio: 7 escaños la candidatura estatal, 14 contando confluencias.'},
 {id:'data10',f:'DATA10',c:'OKDIARIO',pub:23,v:{},s:{PP:131,PSOE:117,VOX:62,ERC:9,JUNTS:5},note:'Anunciada como la última publicada antes de la veda.'},
 {id:'sondaxe',f:'Sondaxe',c:'La Voz de Galicia',campo:'14–18 nov',n:1000,pub:20,part:70.7,v:{PP:29.3,PSOE:27.8},s:{PP:123,PSOE:110},note:'Seguimiento diario; participación estimada del 70,7 %.'},
 {id:'sw',f:'SW Demoscopia',c:'La Séptima',pub:17,v:{PSOE:31.9,PP:28.9,VOX:16.5},s:{PSOE:134,FA:11},ppvox:172,note:'De las pocas que dan ganador al PSOE: PP + Vox se quedarían en 172.'},
 {id:'cis',f:'CIS',c:'Barómetro de noviembre (estudio 3587)',campo:'10–17 nov',n:8034,pub:23,v:{PSOE:34.4,PP:24.7,VOX:15.6,FA:5.7,ERC:2.7,SALF:1.8,ADE:1.7,BNG:1.1,JUNTS:1.0,POD:0.8,PNV:0.7},s:{},note:'Sin reparto de escaños. ERC concurre con Podemos en Cataluña. El CIS estima con un modelo propio y queda lejos del resto.'},
 {id:'cispre',f:'CIS preelectoral',c:'Macroencuesta (estudio 3584)',campo:'7–30 oct',n:45074,pub:12,v:{PSOE:33.3,PP:25.5,VOX:18.4,FA:4.7,ERC:3.1,BIL:1.8,JUNTS:1.2,BNG:1.0,PNV:0.7},s:{PSOE:[134,143],PP:[98,106],VOX:[57,65],ERC:[10,14],FA:[7,11]},note:'45.000 entrevistas. Única con escaños que deja a PP + Vox sin mayoría (155–171).'},
];
const MEDIA_DEM={s:{PP:128,PSOE:116,VOX:63,FA:10,ERC:9,BIL:8,JUNTS:5,ADE:4,PNV:4,BNG:2,CC:1}};
const R2023={s:{PP:138,PSOE:121,VOX:33,FA:31,ERC:7,JUNTS:7,BIL:6,PNV:5,BNG:1,CC:1},v:{PP:33.1,PSOE:31.7,VOX:12.4,FA:12.3}}; // PP con UPN; FA = Sumar en 2023
const TRACKS={
 s2:{l:'Sigma Dos',d:['12 nov','13 nov','16 nov','18 nov','20 nov','23 nov'],PP:[30.8,31.0,30.7,30.7,31.2,31.9],PSOE:[25.3,25.4,26.4,26.7,27.6,28.6],VOX:[19.6,19.7,19.8,19.7,18.9,17.8],FA:[7.3,7.3,6.7,null,7.1,7.1]},
 avg:{l:'Media de encuestas',d:['8 nov','9 nov','11 nov','14 nov','16 nov','18 nov'],PP:[30.8,31.2,31.5,31.4,31.5,31.4],PSOE:[26.2,27.1,26.8,26.9,27.2,27.4],VOX:[19.5,19.0,19.1,19.1,18.9,null],FA:[6.8,6.5,6.2,6.4,6.4,null]},
 db40:{l:'40dB.',d:['9 nov','15 nov','23 nov'],PP:[31.9,31.4,31.8],PSOE:[29.9,29.9,30.9],VOX:[18.0,null,17.3],FA:[null,null,5.7]}
};
const midv=x=>Array.isArray(x)?(x[0]+x[1])/2:x;
const lo=x=>Array.isArray(x)?x[0]:x, hi=x=>Array.isArray(x)?x[1]:x;
const fmtS=x=>Array.isArray(x)?`${x[0]}–${x[1]}`:String(x);
function hasSeats(p){return p.s.PP!=null&&p.s.VOX!=null}
function ppvoxOf(p){if(p.ppvox!=null)return {m:p.ppvox,lo:p.ppvox,hi:p.ppvox};if(!hasSeats(p))return null;return {m:midv(p.s.PP)+midv(p.s.VOX),lo:lo(p.s.PP)+lo(p.s.VOX),hi:hi(p.s.PP)+hi(p.s.VOX)}}
function pollFull(p){
  const arr=Array(NP).fill(0);let ks=0;const known=new Set();
  Object.entries(p.s).forEach(([k,v])=>{arr[PI[k]]=midv(v);ks+=midv(v);known.add(k)});
  if(ks>TOTAL){return largestRemainder(arr.map(v=>v*TOTAL/ks),TOTAL)}
  const rest=TOTAL-ks;const others=PARTIES.map((P,i)=>i).filter(i=>!known.has(PARTIES[i].id)&&POLL_SEATS[i]>0);
  const tot=others.reduce((a,i)=>a+POLL_SEATS[i],0);
  if(rest>0&&tot>0)others.forEach(i=>arr[i]=rest*POLL_SEATS[i]/tot);else if(rest>0)arr[PI.OTR]+=rest;
  return largestRemainder(arr,TOTAL);
}
function svgRanges(){
  const ids=['PP','PSOE','VOX','FA','ERC','BIL'];const X0=86,X1=344,MAX=150,rowH=34;const H=ids.length*rowH+26;
  const x=v=>X0+(X1-X0)*v/MAX;let g='';
  [0,50,100,150].forEach(t=>{g+=`<line class="grid" x1="${x(t)}" y1="4" x2="${x(t)}" y2="${H-18}"/><text x="${x(t)}" y="${H-4}" text-anchor="middle">${t}</text>`});
  ids.forEach((id,r)=>{const P=PARTIES[PI[id]];const y=10+r*rowH+10;
    const vals=POLLS.filter(p=>p.s[id]!=null).map(p=>midv(p.s[id]));if(!vals.length)return;
    const mn=Math.min(...vals),mx=Math.max(...vals),av=vals.reduce((a,b)=>a+b,0)/vals.length,old=R2023.s[id];
    g+=`<text class="lab" x="0" y="${y+4}">${esc(P.s)}</text>`;
    g+=`<rect x="${x(mn)}" y="${y-6}" width="${Math.max(3,x(mx)-x(mn))}" height="12" rx="6" fill="${P.c}" fill-opacity=".38"/>`;
    g+=`<circle cx="${x(av)}" cy="${y}" r="6" fill="${P.c}" stroke="#060A17" stroke-width="2"/>`;
    if(old!=null)g+=`<line x1="${x(old)}" y1="${y-11}" x2="${x(old)}" y2="${y+11}" stroke="#F2F4FA" stroke-width="2" stroke-dasharray="2 2"/>`;
    g+=`<text class="val" x="${x(av)}" y="${y-10}" text-anchor="middle">${fmt(av,0)}</text>`;
    g+=`<text x="${X0-6}" y="${y+15}" text-anchor="end" font-size="10">${mn===mx?mn:fmt(mn,0)+'–'+fmt(mx,0)}</text>`});
  return `<svg class="chart" viewBox="0 0 350 ${H}" role="img" aria-label="Horquilla de escaños por partido en los últimos sondeos">${g}</svg>`;
}
function svgPPVox(){
  const rows=POLLS.map(p=>({p,v:ppvoxOf(p)})).filter(r=>r.v).sort((a,b)=>b.v.m-a.v.m);
  const X0=104,X1=344,A=150,B=210,rowH=24,H=rows.length*rowH+28;const x=v=>X0+(X1-X0)*(Math.max(A,Math.min(B,v))-A)/(B-A);let g='';
  [150,160,170,180,190,200,210].forEach(t=>{g+=`<line class="grid" x1="${x(t)}" y1="2" x2="${x(t)}" y2="${H-20}"/><text x="${x(t)}" y="${H-6}" text-anchor="middle">${t}</text>`});
  g+=`<line class="maj" x1="${x(176)}" y1="0" x2="${x(176)}" y2="${H-20}"/><text x="${x(176)+4}" y="10" fill="#FFC83D" font-weight="700">176</text>`;
  rows.forEach((r,i)=>{const y=14+i*rowH;const ok=r.v.m>=MAJ;const col=ok?'#FFC83D':'#7FB2FF';
    g+=`<text class="lab" x="0" y="${y+4}">${esc(r.p.f)}</text>`;
    if(r.v.hi>r.v.lo)g+=`<rect x="${x(r.v.lo)}" y="${y-4}" width="${x(r.v.hi)-x(r.v.lo)}" height="8" rx="4" fill="${col}" fill-opacity=".3"/>`;
    g+=`<circle cx="${x(r.v.m)}" cy="${y}" r="5.5" fill="${col}"/><text class="val" x="${x(r.v.m)+(r.v.m>203?-9:9)}" y="${y+4}" text-anchor="${r.v.m>203?'end':'start'}">${r.v.lo===r.v.hi?r.v.m:r.v.lo+'–'+r.v.hi}</text>`});
  return `<svg class="chart" viewBox="0 0 350 ${H}" role="img" aria-label="Escaños de PP más Vox en cada sondeo frente a la mayoría de 176">${g}</svg>`;
}
function svgTrack(key){
  const T=TRACKS[key];const ids=['PP','PSOE','VOX','FA'];const W=350,H=200,X0=30,X1=318,Y0=12,Y1=176,MAX=35;
  const n=T.d.length;const x=i=>X0+(X1-X0)*(n===1?0.5:i/(n-1));const y=v=>Y1-(Y1-Y0)*v/MAX;let g='';
  [0,10,20,30].forEach(t=>{g+=`<line class="grid" x1="${X0}" y1="${y(t)}" x2="${X1}" y2="${y(t)}"/><text x="${X0-6}" y="${y(t)+4}" text-anchor="end">${t}%</text>`});
  T.d.forEach((d,i)=>{if(n<=6||i%2===0||i===n-1)g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${d}</text>`});
  ids.forEach(id=>{const P=PARTIES[PI[id]];const pts=T[id].map((v,i)=>v==null?null:[x(i),y(v),v]).filter(Boolean);if(!pts.length)return;
    g+=`<polyline fill="none" stroke="${P.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}"/>`;
    pts.forEach((p,j)=>{g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${j===pts.length-1?4.5:2.5}" fill="${P.c}"/>`});
    const L=pts[pts.length-1];g+=`<text class="val" x="${L[0]+7}" y="${L[1]+4}" fill="${P.c}">${fmt(L[2])}</text>`});
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución del voto estimado: ${esc(T.l)}">${g}</svg><div class="legend2">${ids.map(id=>{const P=PARTIES[PI[id]];return `<span><i style="background:${P.c}"></i>${esc(P.s)}</span>`}).join('')}</div>`;
}
function svgVs2023(){
  const ids=['PP','PSOE','VOX','FA','ERC','JUNTS','BIL','PNV','BNG','ADE','CC'];const rowH=22,H=ids.length*rowH+8,C=210,S=3.2;let g=`<line class="grid" x1="${C}" y1="0" x2="${C}" y2="${H}"/>`;
  ids.forEach((id,r)=>{const P=PARTIES[PI[id]];const now=MEDIA_DEM.s[id]||0,old=R2023.s[id]||0,d=now-old;const y=8+r*rowH;
    g+=`<text class="lab" x="0" y="${y+8}">${esc(P.s)}</text><text x="88" y="${y+8}" font-size="10.5">${old} → ${now}</text>`;
    const w=Math.abs(d)*S;g+=`<rect x="${d>=0?C:C-w}" y="${y}" width="${Math.max(w,1.5)}" height="11" rx="3" fill="${P.c}"/>`;
    g+=`<text class="val" x="${d>=0?C+w+5:C-w-5}" y="${y+9}" text-anchor="${d>=0?'start':'end'}">${d>0?'+':''}${d}</text>`});
  return `<svg class="chart" viewBox="0 0 350 ${H}" role="img" aria-label="Escaños de la media de encuestas frente a 2023">${g}</svg>`;
}
function pollCard(p){
  const pv=ppvoxOf(p);const ids=PARTIES.map(P=>P.id).filter(id=>p.v[id]!=null||p.s[id]!=null);
  ids.sort((a,b)=>(midv(p.s[b])||p.v[b]||0)-(midv(p.s[a])||p.v[a]||0));
  const rows=ids.map(id=>{const P=PARTIES[PI[id]];const sv=p.s[id];const old=R2023.s[id];const d=sv!=null&&old!=null?Math.round(midv(sv)-old):null;
    return `<tr><td><i style="background:${P.c}"></i>${esc(P.s)}</td><td>${p.v[id]!=null?fmt(p.v[id])+' %':'—'}</td><td>${sv!=null?fmtS(sv):'—'}${d!=null?`<span class="dif">${d>0?'+':''}${d}</span>`:''}</td></tr>`}).join('');
  const meta=[p.campo?`Campo ${p.campo}`:'',p.n?`${p.n.toLocaleString('es-ES')} entrevistas`:'',`publicada el ${p.pub} nov`,p.part?`participación ${fmt(p.part)} %`:''].filter(Boolean).join(' · ');
  const badge=pv?`<span class="badge ${pv.m>=MAJ?'y':'n'}">PP+Vox ${pv.lo===pv.hi?pv.m:pv.lo+'–'+pv.hi}</span>`:'<span class="badge n">Sin escaños</span>';
  return `<div class="pcard"><div class="ph"><b>${esc(p.f)}</b><span>${esc(p.c)}</span>${badge}</div><div class="meta">${esc(meta)}</div>
    ${hasSeats(p)?miniBar(pollFull(p)):''}
    <table class="pt"><thead><tr><th>Partido</th><th>Voto</th><th>Escaños <span class="dif">vs 23J</span></th></tr></thead><tbody>${rows}</tbody></table>
    ${p.note?`<p class="note">${esc(p.note)}</p>`:''}
    ${hasSeats(p)&&p.s.PSOE!=null?`<div class="row" style="margin-top:10px"><button class="btn small" data-act="pollscen" data-v="${p.id}">Llevar al pactómetro</button></div>`:''}</div>`;
}
function drawSondeos(){
  const sp=POLLS.filter(p=>ppvoxOf(p));const maj=sp.filter(p=>ppvoxOf(p).m>=MAJ).length;
  const gaps=POLLS.filter(p=>p.v.PP!=null&&p.v.PSOE!=null).map(p=>({p,g:p.v.PP-p.v.PSOE}));
  const priv=gaps.filter(x=>!x.p.id.startsWith('cis'));const gAvg=priv.reduce((a,x)=>a+x.g,0)/priv.length;
  const pvs=sp.map(p=>ppvoxOf(p).m);const pvAvg=pvs.reduce((a,b)=>a+b,0)/pvs.length;
  const ppS=POLLS.filter(p=>p.s.PP!=null).map(p=>midv(p.s.PP));
  const sort=ui.psort||'ppvox';const list=POLLS.slice().sort(sort==='fecha'?(a,b)=>b.pub-a.pub:sort==='psoe'?(a,b)=>(midv(b.s.PSOE)||0)-(midv(a.s.PSOE)||0):(a,b)=>((ppvoxOf(b)||{m:0}).m-(ppvoxOf(a)||{m:0}).m));
  const trk=ui.trk||'s2';
  $('#main').innerHTML=`${exitCardHTML()}<section class="card">
    <h2>Los últimos sondeos</h2>
    <p class="small muted">Lo último publicado antes de la veda: la ley prohíbe difundir encuestas los cinco días previos a la votación (del 24 al 28 de noviembre). ${POLLS.length} estudios de ${new Set(POLLS.map(p=>p.f.split(' ')[0])).size} institutos.</p>
    <div class="kpis">
      <div class="kpi gold"><b class="num">${maj} de ${sp.length}</b><span>sondeos con escaños dan a PP + Vox la mayoría absoluta</span></div>
      <div class="kpi"><b class="num">${fmt(pvAvg,0)}</b><span>escaños de PP + Vox de media (a ${fmt(pvAvg-MAJ,0)} de la absoluta)</span></div>
      <div class="kpi"><b class="num">+${fmt(gAvg)}</b><span>puntos de ventaja del PP sobre el PSOE en las privadas; el CIS da +${fmt(-gaps.find(x=>x.p.id==='cis').g)} al PSOE</span></div>
      <div class="kpi"><b class="num">${fmt(Math.min(...ppS),0)}–${fmt(Math.max(...ppS),0)}</b><span>horquilla del PP entre sondeos (en 2023 sacó 137 + 1 de UPN)</span></div>
    </div>
  </section>
  <section class="card"><h2>PP + Vox en cada sondeo</h2><p class="small muted">Punto: estimación central. Barra: horquilla publicada. Línea dorada: mayoría absoluta.</p>${svgPPVox()}</section>
  <section class="card"><h2>Horquilla por partido</h2><p class="small muted">Barra: del sondeo que menos le da al que más. Punto: media. Raya blanca: escaños en 2023.</p>${svgRanges()}</section>
  <section class="card"><h2>Cómo se movió la campaña</h2>
    <div class="seg" role="group" aria-label="Fuente">${Object.entries(TRACKS).map(([k,T])=>`<button data-act="trk" data-v="${k}" aria-pressed="${trk===k}">${esc(T.l)}</button>`).join('')}</div>
    ${svgTrack(trk)}<p class="note">Voto estimado en %. ${trk==='s2'?'El PSOE recorta 3,3 puntos en once días y Vox cede casi dos.':trk==='avg'?'Media del último sondeo de cada instituto, según DEMÓCRATA.':'Entregas del seguimiento diario para El País y la SER.'}</p></section>
  <section class="card"><h2>Frente a 2023</h2><p class="small muted">Escaños de la media final de encuestas comparados con el 23J. Frente Amplio se compara con Sumar.</p>${svgVs2023()}</section>
  <section class="card"><h2>Ficha de cada encuesta</h2>
    <div class="seg" role="group" aria-label="Ordenar">${[['ppvox','Por PP+Vox'],['psoe','Por PSOE'],['fecha','Más recientes']].map(([k,l])=>`<button data-act="psort" data-v="${k}" aria-pressed="${sort===k}">${l}</button>`).join('')}</div>
    ${list.map(pollCard).join('')}
    <p class="note">Cifras según la publicación de cada medio. Cuando la empresa da horquilla, el pactómetro usa el punto medio; los partidos de los que no publicó dato se rellenan con la media de encuestas para completar los 350.</p></section>`;
}

// ================= Porra exprés, retos y noticias =================
const BIG=['PP','PSOE','VOX','FA'];
const BIGMAX={PP:200,PSOE:200,VOX:120,FA:40};
const PORRA_PRESETS=[['media','📊 La media'],['dados','🎲 Tirar los dados'],['40db','40dB.'],['s2','Sigma Dos'],['gad3','GAD3'],['socio','SocioMétrica'],['cispre','CIS']];
const PK=Object.fromEntries(PROV.map((p,k)=>[p[0],k]));
const BATTLE=[['B',['PSOE','ERC','JUNTS','PP']],['GI',['PSOE','JUNTS','ERC']],['L',['PSOE','JUNTS','ERC','PP']],['T',['PSOE','PP','ERC','VOX']],['BI',['BIL','PNV','PSOE']],['SS',['BIL','PNV']],['VI',['PSOE','BIL','PP','PNV']],['NA',['PP','BIL','PSOE']],['GC',['PSOE','PP']],['TF',['PSOE','PP','CC']],['SE',['PP','PSOE']],['O',['PP','PSOE']],['MU',['PP','VOX']],['AL',['PP','VOX']]];
// Topes de los partidos pequeños: territoriales (no pueden sacar más escaños de los que reparten sus provincias)
// y "razonables" (por encima, la app pregunta si va en serio).
const TERR={BIL:['PV','NC'],PNV:['PV'],ERC:['CT'],JUNTS:['CT'],BNG:['GA'],CC:['CN'],ADE:['AN']};
const TMAX=Object.fromEntries(PARTIES.map(P=>[P.id,TERR[P.id]?PROV.filter(r=>TERR[P.id].includes(r[2])).reduce((a,r)=>a+r[3],0):TOTAL]));
const RMAX={POD:10,BIL:10,ADE:12,BNG:5,ERC:16,PNV:8,JUNTS:14,CC:4,OTR:6,SALF:8};
const SMALL=PARTIES.map((P,j)=>j).filter(j=>!BIG.includes(PARTIES[j].id));
function capSeat(i,v){return clampInt(v,0,Math.min(TOTAL,TMAX[PARTIES[i].id]))}
function oddSmall(s){return SMALL.filter(j=>s[j]>RMAX[PARTIES[j].id]).map(j=>({id:PARTIES[j].id,v:s[j],max:RMAX[PARTIES[j].id],t:TMAX[PARTIES[j].id]}))}
function oddTxt(o){const P=PARTIES[PI[o.id]];return `${P.s} ${o.v}`}
// Mover un grande: lo compensan los otros grandes (primero los que aún no has tocado; si ya los tocaste todos,
// el que tocaste hace más tiempo). Los pequeños no se mueven salvo que no quede otra.
function setBig(id,v){
  const i=PI[id];ui.bigTouch=(ui.bigTouch||[]).filter(x=>x!==id);
  v=clampInt(v,0,BIGMAX[id]);let need=TOTAL-(sum(me.s)-me.s[i]+v); // lo que deben cambiar los demás (+ subir, − bajar)
  const others=BIG.filter(x=>x!==id);const untouched=others.filter(x=>!ui.bigTouch.includes(x));
  const groups=[];if(untouched.length)groups.push(untouched.map(x=>PI[x]));ui.bigTouch.filter(x=>x!==id).forEach(x=>groups.push([PI[x]]));
  const apply=(idx,amt,maxOf)=>{ // reparte amt entre idx en proporción a lo que tienen, sin pasarse de límites; devuelve lo aplicado
    let left=amt;for(let it=0;it<6&&left!==0;it++){const room=idx.filter(j=>left>0?me.s[j]<maxOf(j):me.s[j]>0);if(!room.length)break;
      const wts=room.map(j=>me.s[j]+(left>0?1:0));const tw=sum(wts)||room.length;const share=largestRemainder(wts.map(w=>Math.abs(left)*w/tw),Math.abs(left));
      room.forEach((j,q)=>{const d=Math.sign(left)*share[q];const nv=Math.max(0,Math.min(maxOf(j),me.s[j]+d));left-=nv-me.s[j];me.s[j]=nv})}
    return amt-left};
  me.s[i]=v;
  for(const g of groups){if(need===0)break;need-=apply(g,need,j=>BIGMAX[PARTIES[j].id])}
  if(need!==0)need-=apply(SMALL,need,j=>Math.min(RMAX[PARTIES[j].id],TMAX[PARTIES[j].id]));
  if(need!==0){me.s[i]=clampInt(v+need,0,BIGMAX[id]);need=0}
  ui.bigTouch.push(id);return me.s[i];
}
// Arregla un reparto raro de pequeños: pequeños como la media de encuestas y los grandes, en proporción a lo que pusiste.
function fixedSmall(s){const out=s.slice();SMALL.forEach(j=>out[j]=POLL_SEATS[j]);const big=BIG.map(id=>PI[id]);const room=TOTAL-SMALL.reduce((a,j)=>a+out[j],0);
  const b=big.map(j=>s[j]);const tb=sum(b);const lr=largestRemainder(tb?b.map(x=>x*room/tb):big.map(j=>POLL_SEATS[j]*room/big.reduce((a,k)=>a+POLL_SEATS[k],0)),room);
  big.forEach((j,q)=>out[j]=Math.min(BIGMAX[PARTIES[j].id],lr[q]));const diff=TOTAL-sum(out);if(diff)out[PI.PSOE]+=diff;return out}
function oddCardHTML(){const o=oddSmall(me.s);if(!o.length||locked()||LS.get('p29.oddack','')===me.s.join(','))return '';const f=fixedSmall(me.s);
  return `<div class="oddc"><b>⚠️ Ojo con los pequeños: ${esc(o.map(oddTxt).join(', '))}</b>
    <p class="small">${o.map(x=>`${esc(PARTIES[PI[x.id]].s)} ${x.t<TOTAL?`solo se presenta en provincias que reparten ${x.t} escaños`:'nunca ha pasado de unos pocos escaños'}`).join('; ')}. Suele pasar al mover los grandes sin afinar el resto.</p>
    <p class="small">Si lo arreglo: pequeños como la media de encuestas y tus grandes en proporción → <b>${esc(topLine(f,5))}</b></p>
    <div class="row"><button class="btn small primary" data-act="fixsmall">Arreglarlo</button><button class="btn small" data-act="oddok">Lo dejo así</button></div></div>`}
function maybeOddModal(){
  if(locked()||!me.t||modalOpen())return;const o=oddSmall(me.s);if(!o.length)return;const sig=me.s.join(',');if(LS.get('p29.oddack','')===sig||LS.get('p29.oddseen','')===sig)return;LS.set('p29.oddseen',sig);
  $('#modal').innerHTML=`<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="oddt"><div class="sheet"><h2 id="oddt">Revisa <span>tu porra</span></h2>${oddCardHTML()}
    <p class="small muted" style="margin-top:10px">Puedes cambiarla hasta las 21:00.</p></div></div>`;
}
function dice(){const r=()=>Math.random()+Math.random()-1;const v=POLL_SEATS.map(s=>Math.max(0,s+r()*(s>40?22:s>5?s*.6:2.5)));if(Math.random()<.3)v[PI.POD]=1+Math.random()*2;return largestRemainder(v.map(x=>x*TOTAL/sum(v)),TOTAL)}
function porraPreset(k){if(k==='media')return POLL_SEATS.slice();if(k==='dados')return dice();const p=POLLS.find(x=>x.id===k);return p?pollFull(p):POLL_SEATS.slice()}
function porraQuips(s){
  const ppvox=s[PI.PP]+s[PI.VOX];const inv=['PSOE','FA','POD','ERC','JUNTS','BIL','PNV','BNG','CC'].reduce((a,id)=>a+s[PI[id]],0);
  const w=argmax(s);const so=s.slice().sort((a,b)=>b-a);const m=so[0]-so[1];
  return [m===0?'¡Empate en cabeza! Se decide en el último escaño.':`Gana ${PARTIES[w].s} por ${m} ${m===1?'escaño':'escaños'}${m<=5?': foto finish':m>=40?': paliza':''}.`,
    ppvox>=MAJ?`PP + Vox: ${ppvox}. Suman mayoría absoluta (+${ppvox-MAJ}).`:`PP + Vox: ${ppvox}. Se quedan a ${MAJ-ppvox} de la absoluta.`,
    inv>=MAJ?`Los socios de la investidura de 2023 suman ${inv}: les llega.`:`Los socios de la investidura de 2023 suman ${inv}: les faltan ${MAJ-inv}.`];
}
function quipsHTML(){return porraQuips(me.s).map(q=>`<li>${esc(q)}</li>`).join('')}
function restLine(){const s=me.s.map((v,i)=>BIG.includes(PARTIES[i].id)?0:v);return `Resto (${sum(s)}): ${topLine(s,12)||'nadie'}`}
let rplId=0;function schedLive(){if(rplId)return;rplId=requestAnimationFrame(()=>{rplId=0;refreshPorraLive()})}
function refreshPorraLive(skipInputs){
  saveMeLocal();
  BIG.forEach(id=>{const v=me.s[PI[id]];const r=$('#bg-'+id);if(r){if(+r.value!==v)r.value=v;r.style.setProperty('--p',Math.min(100,v/BIGMAX[id]*100)+'%')}const n=$('#bn-'+id);if(n)n.textContent=v});
  const h=$('#livehemi');if(h)h.innerHTML=miniHemi(me.s);
  const q=$('#quips');if(q)q.innerHTML=quipsHTML();
  const rl=$('#restline');if(rl)rl.textContent=restLine();
  const ob=$('#oddbox');if(ob){const h2=oddCardHTML();if(ob.innerHTML!==h2)ob.innerHTML=h2}
  if(!skipInputs)PARTIES.forEach((p,i)=>{const inp=$('#s-'+p.id);if(inp&&document.activeElement!==inp)inp.value=me.s[i]});
  updateSum();
}
function partLabel(p){return p<60?'Domingo de sofá y mantita':p<66?'Tirando a floja':p<70?'Normalita, como siempre':p<74?'Bastante movilización':p<78?'Colas en los colegios':'Participación histórica'}
function porraPersona(s){const d=s.reduce((a,v,i)=>a+Math.abs(v-POLL_SEATS[i]),0);if(d<=8)return ['📋','Clon de la encuesta'];if(d<=24)return ['🧐','Demóscopo prudente'];if(d<=50)return ['🔮','Visionario'];return ['💥','Kamikaze electoral']}
function buzz(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function scqHTML(k){const q=[];if(resultsInfo())q.push(['res','🗳️ Resultado']);if(EXIT.data)q.push(['pu','📺 Pie de urna']);q.push(['poll','📊 Media']);if(porraOK(me))q.push(['me','✏️ Mi porra']);if(players().length>=2)q.push(['avg','👥 El grupo']);
  return `<div class="scq">${q.map(([kk,l])=>`<button class="chip ${k===kk?'sel':'ghost'}" data-act="scq" data-v="${kk}">${l}</button>`).join('')}</div>`}
function canExact(seats){const reach=new Set([0]);seats.forEach(v=>{if(!v)return;[...reach].forEach(r=>{if(r+v<=MAJ)reach.add(r+v)})});return reach.has(MAJ)}
function retosOf(seats,coal){
  const t=tally(seats,coal).si;const siN=PARTIES.filter((p,i)=>coal[p.id]==='si'&&seats[i]).length;const withSeats=PARTIES.filter((p,i)=>seats[i]>0).length;
  const others=TOTAL-seats[PI.PP]-seats[PI.PSOE];const ex=canExact(seats);
  return [
    {id:'dos',e:'✌️',l:'Mayoría con solo dos partidos',ok:t>=MAJ&&siN===2,h:'Busca dos que sumen 176 o más'},
    {id:'exacto',e:'🎯',l:'Clavar 176 síes exactos',ok:t===MAJ,h:ex?'Hay al menos una combinación: encuéntrala':'Imposible con este reparto',no:!ex},
    {id:'sin',e:'🙅',l:'Mayoría sin PP ni PSOE',ok:t>=MAJ&&coal.PP!=='si'&&coal.PSOE!=='si',h:others>=MAJ?'Difícil, pero se puede':`Imposible: sin ellos solo quedan ${others}`,no:others<MAJ},
    {id:'todos',e:'🤝',l:'Unanimidad: todos a favor',ok:withSeats>0&&siN===withSeats,h:'350 de 350, como en las películas'}];
}
function retosHTML(seats,coal){return `<section class="card"><h2>Retos del pactómetro</h2><div class="retos">${retosOf(seats,coal).map(r=>`<div class="reto${r.ok?' ok':r.no?' no':''}"><span class="re">${r.e}</span><div><b>${esc(r.l)}</b><small>${esc(r.h)}</small></div><span class="st">${r.ok?'¡Hecho!':r.no?'Imposible':'Pendiente'}</span></div>`).join('')}</div></section>`}
function shareHTML(seats,coal,t,v){
  if(!t.si)return '';const names=PARTIES.filter((p,i)=>coal[p.id]==='si'&&seats[i]).map(p=>p.s);
  const txt=`🏛️ Mi pacto en el Pactómetro del Sofá: ${names.join(' + ')} = ${t.si} escaños → ${v.big}${ui.pactName?' («'+ui.pactName+'»)':''}${window.P29_WEB?'\n'+location.origin+'/':''}`;
  return `<div class="row" style="margin-top:8px"><a class="btn wa small wide" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Compartir este pacto por WhatsApp</a></div>`;
}
let NEWS={st:'idle',data:null,at:0,src:'all'};
function fmtAgo(t){if(!t)return '';const m=Math.round((Date.now()-t)/6e4);if(m<1)return 'ahora';if(m<60)return `hace ${m} min`;const h=Math.floor(m/60);if(h<24)return `hace ${h} h`;return new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'short'})}
async function loadNews(force){
  if(!window.P29_WEB){NEWS.st='na';return}
  if(NEWS.st==='loading')return;if(!force&&NEWS.data&&Date.now()-NEWS.at<9e4)return;
  NEWS.st='loading';if(ui.tab==='noticias')drawNoticias();
  try{const r=await fetch('/api/noticias',{cache:'no-store'});if(!r.ok)throw new Error(String(r.status));const d=await r.json();
    d.items=(d.items||[]).filter(n=>n&&typeof n.t==='string'&&/^https?:\/\//.test(n.u||''));NEWS.data=d;NEWS.at=Date.now();NEWS.st='ok'}
  catch(e){NEWS.st=NEWS.data?'ok':'err'}
  if(ui.tab==='noticias')drawNoticias();drawTicker();
}
function newsItemHTML(n){return `<a class="nitem" href="${esc(n.u)}" target="_blank" rel="noopener"><span class="nsrc">${esc(n.s)}</span><span class="ntime">${esc(fmtAgo(n.d))}</span><b>${esc(n.t)}</b></a>`}
function newsListHTML(list,top){
  if(top>0&&top<list.length)return `<h3 style="margin-top:0">Lo último de cada medio</h3><div class="news">${list.slice(0,top).map(newsItemHTML).join('')}</div><h3 style="margin-top:18px">Más titulares</h3><div class="news">${list.slice(top).map(newsItemHTML).join('')}</div>`;
  return `<div class="news">${list.slice().sort((a,b)=>(b.d||0)-(a.d||0)).map(newsItemHTML).join('')}</div>`;
}
function drawNoticias(){
  if(!window.P29_WEB){$('#main').innerHTML=`<section class="card"><h2>Noticias del 29N</h2><p class="small muted">Los titulares en directo funcionan en la versión web del pactómetro.</p><div class="row" style="margin-top:12px"><a class="btn primary wide" href="https://pactometro-29n.vercel.app/#noticias" target="_blank" rel="noopener">Abrir las noticias</a></div></section>`;return}
  if(!NEWS.data&&NEWS.st==='idle')setTimeout(()=>loadNews(),0);
  const d=NEWS.data;const items=d?d.items:[];const sel=NEWS.src;const counts={};items.forEach(i=>counts[i.s]=(counts[i.s]||0)+1);
  const list=items.filter(i=>sel==='all'||i.s===sel);const down=d&&d.fuentes?d.fuentes.filter(f=>!f.ok).map(f=>f.s):[];
  $('#main').innerHTML=`<section class="card">
    <div class="row" style="justify-content:space-between;flex-wrap:nowrap"><h2 style="margin:0">Noticias del 29N</h2><button class="btn small" data-act="newsref"${NEWS.st==='loading'?' disabled':''}>${NEWS.st==='loading'?'Cargando…':'Actualizar'}</button></div>
    <p class="small muted" style="margin-top:8px">Titulares de los principales medios, de todas las líneas editoriales y con el mismo peso: como mucho 6 por medio, y tantos de medios progresistas como de conservadores. Se actualiza sola cada dos minutos; toca un titular para leerlo en su web.${d?' Última actualización: '+new Date(d.at).toLocaleTimeString('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'})+'.':''}</p>
    ${Object.keys(counts).length?`<div class="qchips"><button class="chip ${sel==='all'?'sel':'ghost'}" data-act="newssrc" data-v="all">Todos · ${items.length}</button>${Object.entries(counts).sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([s,n])=>`<button class="chip ${sel===s?'sel':'ghost'}" data-act="newssrc" data-v="${esc(s)}">${esc(s)} · ${n}</button>`).join('')}</div>`:''}
  </section>
  <section class="card">${!d?(NEWS.st==='err'?'<p class="muted">No he podido traer las noticias. Prueba con Actualizar en un momento.</p>':'<p class="muted">Cargando titulares…</p>'):list.length?newsListHTML(list,sel==='all'?(+d.top||0):0):'<p class="muted">Ahora mismo no hay titulares sobre las elecciones.</p>'}
  ${down.length?`<p class="note">Sin respuesta ahora mismo: ${esc(down.join(', '))}.</p>`:''}</section>
  <section class="card"><h2>Datos oficiales</h2><p class="small muted">El escrutinio oficial lo publica el Ministerio del Interior.</p><div class="row" style="margin-top:10px"><a class="btn wide" href="https://29neleccionesgenerales.es" target="_blank" rel="noopener">29neleccionesgenerales.es</a></div></section>`;
}

// ================= Noche electoral: pie de urna, remontadas, destape, ceremonia, imagen =================
const EXIT_FROM=Date.UTC(2026,10,29,18,55,0); // 19:55 en Madrid: empieza a mirar si hay sondeo a pie de urna
const PU_T=Date.UTC(2026,10,29,19,0,0);       // 20:00 en Madrid: salen los sondeos a pie de urna en la tele
let EXIT={data:null,sig:''};
function exitClean(d){
  if(!d||!Array.isArray(d.fuentes))return null;
  const okv=v=>(typeof v==='number'&&v>=0&&v<=TOTAL)||(Array.isArray(v)&&v.length===2&&v.every(x=>typeof x==='number'&&x>=0&&x<=TOTAL));
  const f=d.fuentes.filter(x=>x&&x.s&&typeof x.s==='object').map(x=>({f:String(x.f||'Sondeo').slice(0,40),c:String(x.c||'').slice(0,60),nota:String(x.nota||'').slice(0,240),
    s:Object.fromEntries(Object.entries(x.s).filter(([k,v])=>PI[k]!=null&&okv(v)))})).filter(x=>Object.keys(x.s).length>=2);
  return f.length?{at:+d.at||0,fuentes:f}:null;
}
async function loadExit(){
  if(!window.P29_WEB||Date.now()<EXIT_FROM)return;
  try{const r=await fetch('/sondeo.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const d=exitClean(await r.json());if(!d)return;
    const sig=JSON.stringify(d.fuentes);if(sig===EXIT.sig)return;
    const first=!EXIT.data;EXIT.data=d;EXIT.sig=sig;
    if(!results()){if(first){ui.scen='pu';flash('🗳️','¡Sondeo a pie de urna!',exitLine(),'maj');confetti(['#FFC83D','#7FB2FF','#FF3B4E'])}else toast('Sondeo a pie de urna actualizado')}
    softDraw();
  }catch(e){}
}
function exitSeats(i){const d=EXIT.data;if(!d)return null;
  if(i!=null){const f=d.fuentes[i];return f?pollFull({s:f.s}):null}
  const acc={},cnt={};d.fuentes.forEach(f=>Object.entries(f.s).forEach(([k,v])=>{acc[k]=(acc[k]||0)+midv(v);cnt[k]=(cnt[k]||0)+1}));
  const s={};Object.keys(acc).forEach(k=>s[k]=acc[k]/cnt[k]);return pollFull({s});
}
function exitLine(){const s=exitSeats();return s?topLine(s,5):''}
function exitName(){const d=EXIT.data;if(!d)return '';const n=d.fuentes.length;return n===1?d.fuentes[0].f+(d.fuentes[0].c?' · '+d.fuentes[0].c:''):`media de ${n} sondeos`}
function exitCardHTML(){
  const d=EXIT.data;if(!d)return '';const avg=exitSeats();
  const ids=PARTIES.map(P=>P.id).filter(id=>d.fuentes.some(f=>f.s[id]!=null)).sort((a,b)=>avg[PI[b]]-avg[PI[a]]);
  const multi=d.fuentes.length>1;
  return `<section class="card exitc"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><h2 style="margin:0">A pie de urna · 20:00</h2><span class="pill live">Nuevo</span></div>
    <p class="small muted" style="margin-top:6px">Sondeos de las televisiones y radios al cerrar los colegios. ${multi?'La media es la que mueve el ranking hasta que llegue el escrutinio.':'Mueve el ranking hasta que llegue el escrutinio.'}</p>
    ${miniBar(avg)}
    <div class="dtw"><table class="pt"><thead><tr><th>Partido</th>${d.fuentes.map(f=>`<th>${esc(f.f)}${f.c?`<small>${esc(f.c)}</small>`:''}</th>`).join('')}${multi?'<th>Media</th>':''}</tr></thead>
    <tbody>${ids.map(id=>{const P=PARTIES[PI[id]];return `<tr><td><i style="background:${P.c}"></i>${esc(P.s)}</td>${d.fuentes.map(f=>`<td class="num">${f.s[id]!=null?fmtS(f.s[id]):'—'}</td>`).join('')}${multi?`<td class="num"><b>${avg[PI[id]]}</b></td>`:''}</tr>`}).join('')}</tbody></table></div>
    ${d.fuentes.filter(f=>f.nota).map(f=>`<p class="note">${esc(f.f)}: ${esc(f.nota)}</p>`).join('')}
    <div class="row" style="margin-top:10px"><button class="btn small primary" data-act="puscen">Llevar al pactómetro</button><button class="btn small" data-act="tab" data-v="ranking">Ver el ranking</button></div></section>`;
}

// ---- Datos del día publicados por el pactómetro (avances de participación) ----
let DIR={data:null,sig:''};
async function loadDirecto(){
  if(!window.P29_WEB)return;
  try{const r=await fetch('/directo.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const d=await r.json();
    const av=(Array.isArray(d&&d.avances)?d.avances:[]).filter(a=>a&&typeof a.v==='number'&&a.v>0&&a.v<100).map(a=>({h:String(a.h||'').slice(0,5),v:a.v,v23:typeof a.v23==='number'?a.v23:null})).slice(0,4);
    const sig=JSON.stringify(av);if(sig===DIR.sig)return;
    const prevN=DIR.data?DIR.data.avances.length:-1;DIR.data={avances:av};DIR.sig=sig;
    if(prevN>=0&&av.length>prevN&&av.length){const a=av[av.length-1];flash('🗳️',`Participación a las ${a.h}: ${fmt(a.v)} %`,a.v23!=null?`En 2023 a esa hora: ${fmt(a.v23)} %`:'','save')}
    softDraw();
  }catch(e){}
}
function avanceTxt(a){return `Participación a las ${a.h}: ${fmt(a.v)} %${a.v23!=null?` (2023: ${fmt(a.v23)} %)`:''}`}

// ---- Chat de la sala (solo en la web: tabla p29_chat de Supabase) ----
const CHAT={on:false,open:false,msgs:[],last:0,unread:0,lastToast:0,busy:false,timer:null,host:false,seenLast:+(LS.get('p29.chatseen',0))||0,err:0};
const REACT=['😂','🔥','😱','👏','🤡','🍿','🍻','📉'];
function chatName(){return (me.n||LS.get('p29.chatn','')||'').trim().slice(0,24)}
function chatEmoji(){return me.e||'🙂'}
function hm(ts){try{const d=new Date(ts);return d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Madrid'})}catch(e){return ''}}
async function chatPoll(){
  if(!window.P29_CHAT||CHAT.busy)return;CHAT.busy=true;
  try{const rows=await window.P29_CHAT.list(CHAT.last);
    if(!CHAT.on){CHAT.on=true;try{CHAT.host=!!(await window.P29_CHAT.isHost())}catch(e){}drawChatFab()}
    CHAT.err=0;
    if(rows.length){const fresh=rows.filter(r=>r.id>CHAT.last);CHAT.msgs=CHAT.msgs.concat(fresh).slice(-200);CHAT.last=Math.max(CHAT.last,...fresh.map(r=>r.id));
      const others=fresh.filter(r=>r.uid!==window.P29_CHAT.uid&&r.id>CHAT.seenLast);
      if(CHAT.open){markSeen();renderChat(true)}
      else if(others.length&&CHAT.seenLast){CHAT.unread+=others.length;const m=others[others.length-1];if(Date.now()-CHAT.lastToast>8000){CHAT.lastToast=Date.now();toast(`💬 ${m.n}: ${msgPreview(m.m)}`);Snd.fx('pick')}}
      else if(!CHAT.seenLast){markSeen()}
      drawChatFab()}
  }catch(e){if(e&&e.code==='missing'){CHAT.on=false;drawChatFab()}else CHAT.err++}
  finally{CHAT.busy=false}
}
function markSeen(){CHAT.unread=0;CHAT.seenLast=CHAT.last;LS.set('p29.chatseen',CHAT.last)}
function chatSchedule(){clearTimeout(CHAT.timer);const ms=!CHAT.on?60000:CHAT.open?3000:12000;CHAT.timer=setTimeout(async()=>{if(!document.hidden)await chatPoll();chatSchedule()},ms)}
function drawChatFab(){const f=$('#chatfab');if(!f)return;f.hidden=!CHAT.on;f.classList.toggle('lift',ui.tab==='porra'&&!locked());
  f.innerHTML=`<span aria-hidden="true">💬</span>${CHAT.unread?`<b class="num">${CHAT.unread>99?'99+':CHAT.unread}</b>`:''}`;f.setAttribute('aria-label',CHAT.unread?`Chat: ${CHAT.unread} mensajes nuevos`:'Abrir el chat de la sala')}
function msgHTML(r,prev){const mine=r.uid===window.P29_CHAT.uid;const cont=prev&&prev.uid===r.uid&&(new Date(r.created_at)-new Date(prev.created_at))<180000;
  return `<div class="cm${mine?' me':''}${cont?' cont':''}">${!mine&&!cont?`<div class="cw">${esc(r.e)} ${esc(r.n)}</div>`:''}<div class="cb${msgKind(r.m)==='st'?' cbst':''}">${bodyHTML(r.m)}<small>${hm(r.created_at)}</small>${CHAT.host?`<button class="cdel" data-act="chatdel" data-v="${r.id}" aria-label="Borrar mensaje">✕</button>`:''}</div></div>`}
function renderChat(keep){const box=$('#chatlist');if(!box)return;const near=box.scrollHeight-box.scrollTop-box.clientHeight<120;
  box.innerHTML=CHAT.msgs.length?CHAT.msgs.map((r,i)=>msgHTML(r,CHAT.msgs[i-1])).join(''):'<p class="small muted" style="text-align:center;margin:30px 0">Aún no hay mensajes. ¡Rompe el hielo!</p>';
  box.querySelectorAll('video[data-gifcheck]').forEach(v=>{v.removeAttribute('data-gifcheck');v.addEventListener('loadedmetadata',()=>{if(v.duration&&v.duration<=10){v.muted=true;v.loop=true;v.controls=false;v.classList.add('gifv');v.play().catch(()=>{})}},{once:true})});
  if(!keep||near)box.scrollTop=box.scrollHeight}
function openChat(){if(!CHAT.on)return;CHAT.open=true;markSeen();drawChatFab();const nm=chatName();
  $('#modal').innerHTML=`<div class="overlay chato" role="dialog" aria-modal="true" aria-labelledby="chatt"><div class="sheet chatsheet">
    <div class="chathd"><h2 id="chatt">💬 Chat <span>de la sala</span></h2><button class="btn small" data-act="chatclose" aria-label="Cerrar el chat">Cerrar</button></div>
    <div id="chatlist" class="chatlist" aria-live="polite"></div>
    <div class="reacts">${REACT.map(r=>`<button data-act="chatreact" data-v="${r}" aria-label="Enviar ${r}">${r}</button>`).join('')}</div>
    ${nm?'':`<input id="chatnick" class="chatin" maxlength="24" placeholder="Tu nombre en el chat" autocomplete="off">`}
    <div class="stktray" id="stktray" hidden><p class="trayh">GIFs del Pactómetro</p>${Object.keys(GIFP).map(k=>`<button data-act="chatgif" data-v="${k}" aria-label="Enviar GIF ${esc(GIFP[k])}"><img src="/gifs/${k}.gif" alt="" loading="lazy"></button>`).join('')}<p class="trayh">Stickers</p>${Object.keys(STK).map(k=>`<button data-act="chatstk" data-v="${k}" aria-label="Enviar sticker ${esc(STK[k][0])}">${stickerHTML(k)}</button>`).join('')}</div>
    <form class="chatform" id="chatform"><label class="cbtn" id="chatclip" aria-label="Enviar foto, GIF o vídeo">📎<input id="chatfile" type="file" accept="image/*,video/*" hidden></label><button type="button" class="cbtn" data-act="chatstktoggle" aria-label="Stickers">🎭</button><input id="chatmsg" class="chatin" maxlength="280" placeholder="${nm?`Escribe como ${esc(chatEmoji())} ${esc(nm)}…`:'Escribe un mensaje…'}" autocomplete="off" enterkeyhint="send"><button class="btn primary snd2" type="submit" aria-label="Enviar"><span class="lbl">Enviar</span><span class="ico" aria-hidden="true">➤</span></button></form>
  </div></div>`;
  renderChat(false);chatSchedule();chatPoll();setTimeout(()=>{const i=$('#chatnick')||$('#chatmsg');if(i&&window.matchMedia('(pointer:fine)').matches)i.focus()},50)}
function closeChat(){CHAT.open=false;closeModal();chatSchedule();drawChatFab()}
async function chatSend(text){
  text=String(text||'').trim();if(!text)return;let nm=chatName();
  const ni=$('#chatnick');if(!nm&&ni){nm=ni.value.trim().slice(0,24);if(!nm){toast('Pon tu nombre para escribir');ni.focus();return}LS.set('p29.chatn',nm)}
  try{await window.P29_CHAT.send(nm,chatEmoji(),text.slice(0,280));if(ni)ni.remove();const mi=$('#chatmsg');if(mi&&mi.value.trim()===text)mi.value='';Snd.fx('tick');await chatPoll();renderChat(false)}
  catch(e){toast(e&&e.message?String(e.message).slice(0,80):'No se ha podido enviar')}
}

// ---- Chat: stickers propios, fotos/GIFs/vídeos subidos y enlaces ----
const STK={tongo:['¡TONGO!','🧐','#FF3B4E','shake'],remontada:['¡REMONTADA!','🚀','#2BB673','rise'],mayoria:['¡176!','🎉','#FFC83D','bounce'],
  repe:['HUELE A REPETICIÓN','🔁','#9B5DE5','wobble'],losabia:['LO SABÍA','😎','#4CC9F0','zoom'],tartazo:['¡TARTAZO!','🥧','#F15BB5','splat'],
  depende:['DEPENDE','🤡','#FFB400','honk'],duele:['ME DUELE','😭','#5B8CFF','drip'],palomitas:['PALOMITAS','🍿','#FF8A3D','pop'],escrutinio:['¡QUE CUENTEN YA!','🗳️','#22C7C7','shake']};
const GIFP={depende:'Depende',hemi176:'176',tongo:'¡Tongo!',remontada:'¡Remontada!',repeticion:'Otra vez a votar',palomitas:'Palomitas',escrutinio:'Escrutando',tartazo:'¡Tartazo!'};
const MEDIA_RE=/^::m:(i|v):(m\/u-[a-z0-9]{8,40}\/\d{10,14}-[a-z0-9]{4,12}\.(gif|png|jpe?g|webp|mp4|mov|webm))$/;
function stickerHTML(id){const s=STK[id];return s?`<div class="stk a-${s[3]}" style="--sc:${s[2]}"><span class="se">${s[1]}</span><b>${esc(s[0])}</b></div>`:''}
function msgKind(m){if(/^::st:([a-z]+)::$/.test(m)&&STK[m.slice(5,-2)])return 'st';if(/^::g:([a-z0-9]+)::$/.test(m)&&GIFP[m.slice(4,-2)])return 'gif';if(MEDIA_RE.test(m))return 'media';return 'text'}
function msgPreview(m){const k=msgKind(m);if(k==='gif')return '🎞️ GIF: '+GIFP[m.slice(4,-2)];if(k==='st')return '🎭 '+STK[m.slice(5,-2)][0];if(k==='media')return m[4]==='v'?'🎬 Vídeo':'📷 Imagen o GIF';return m.slice(0,60)}
function ytId(u){let m=u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);return m?m[1]:null}
function giphyId(u){let m=u.match(/giphy\.com\/(?:gifs|media|stickers)\/(?:[^\s\/?#]*-)?([A-Za-z0-9]{8,})(?:\/|$|\?|#)/)||u.match(/media\d*\.giphy\.com\/media\/(?:v1\.[^\/]+\/)?([A-Za-z0-9]{8,})\//);return m?m[1]:null}
function textHTML(m){
  const urls=[];const html=esc(m).replace(/https?:\/\/[^\s<]+/g,u=>{const clean=u.replace(/[).,!?;:]+$/,'');const rest=u.slice(clean.length);urls.push(clean.replace(/&amp;/g,'&'));return `<a href="${clean}" target="_blank" rel="noopener nofollow">${clean.length>48?clean.slice(0,45)+'…':clean}</a>${rest}`});
  let emb='';const u=urls[0];
  if(u){const y=ytId(u),gi=giphyId(u);
    if(y)emb=`<button class="yt" data-act="ytplay" data-v="${y}" aria-label="Reproducir vídeo de YouTube"><img src="https://i.ytimg.com/vi/${y}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span></button>`;
    else if(gi)emb=`<img class="cimg" src="https://media.giphy.com/media/${gi}/giphy.gif" alt="GIF" loading="lazy">`;
    else if(/^https:\/\/[^\s]+\.(gif|png|jpe?g|webp)(\?[^\s]*)?$/i.test(u))emb=`<img class="cimg" src="${esc(u)}" alt="Imagen" loading="lazy" referrerpolicy="no-referrer">`;
    else if(/^https:\/\/[^\s]+\.(mp4|webm)(\?[^\s]*)?$/i.test(u))emb=`<video class="cvid" src="${esc(u)}" controls playsinline preload="metadata"></video>`}
  return `<span class="ct">${html}</span>${emb}`}
function bodyHTML(m){const k=msgKind(m);
  if(k==='st')return stickerHTML(m.slice(5,-2));
  if(k==='gif')return `<img class="cimg gifp" src="/gifs/${m.slice(4,-2)}.gif" alt="GIF ${esc(GIFP[m.slice(4,-2)])}" loading="lazy">`;
  if(k==='media'){const mm=m.match(MEDIA_RE);const url=window.P29_CHAT.mediaURL(mm[2]);
    return mm[1]==='v'?`<video class="cvid" src="${url}" controls playsinline preload="metadata" data-gifcheck="1"></video>`:`<a href="${url}" target="_blank" rel="noopener"><img class="cimg" src="${url}" alt="Imagen o GIF" loading="lazy"></a>`}
  return textHTML(m)}
const UP_TYPES={'image/gif':'gif','image/png':'png','image/jpeg':'jpg','image/webp':'webp','video/mp4':'mp4','video/quicktime':'mov','video/webm':'webm'};
async function shrinkImage(file){
  try{const bmp=await createImageBitmap(file);const sc=Math.min(1,1600/Math.max(bmp.width,bmp.height));const cv=document.createElement('canvas');cv.width=Math.round(bmp.width*sc);cv.height=Math.round(bmp.height*sc);
    cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.85));return b&&b.size<file.size?new File([b],'foto.jpg',{type:'image/jpeg'}):file}catch(e){return file}}
async function chatUpload(file){
  if(!file)return;let nm=chatName();const ni=$('#chatnick');if(!nm&&ni){nm=ni.value.trim().slice(0,24);if(!nm){toast('Pon tu nombre antes');ni.focus();return}LS.set('p29.chatn',nm)}
  if(!UP_TYPES[file.type]){toast('Solo fotos, GIFs y vídeos (MP4, MOV o WebM)');return}
  if(/^image\/(jpeg|png|webp)$/.test(file.type)&&file.size>1500000)file=await shrinkImage(file);
  if(file.size>25*1024*1024){toast('Máximo 25 MB: recorta el vídeo un poco');return}
  const kind=file.type.startsWith('video/')?'v':'i';const bt=$('#chatclip');if(bt)bt.classList.add('busy');toast(kind==='v'?'Subiendo vídeo…':'Subiendo…');
  try{const path=await window.P29_CHAT.upload(file,UP_TYPES[file.type]);await window.P29_CHAT.send(nm,chatEmoji(),`::m:${kind}:${path}`);if(ni)ni.remove();Snd.fx('tick');await chatPoll();renderChat(false)}
  catch(e){toast(e&&e.code==='nobucket'?'Las fotos y vídeos aún no están activados':e&&e.code==='toobig'?'Archivo demasiado grande (máx. 25 MB)':'No se ha podido subir'+(e&&e.message?': '+String(e.message).slice(0,60):''))}
  finally{if(bt)bt.classList.remove('busy');const fi=$('#chatfile');if(fi)fi.value=''}}

// ---- Avisos grandes (remontadas, sondeo) ----
let flashT=null;
function flash(e,t,sub,snd){const el=$('#flash');if(!el)return;
  el.innerHTML=`<span class="fe">${e}</span><div><b>${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:''}</div>`;
  el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');if(snd)Snd.fx(snd);buzz([40,30,90]);
  clearTimeout(flashT);flashT=setTimeout(()=>{el.hidden=true},5600)}

// ---- Remontadas: compara el orden del ranking con el anterior ----
let RK=null;
function checkRemontada(){
  const {pl,real,pu,ref}=ranking();const mode=real?'real':pu?'pu':'';
  const ids=pl.map(p=>String(p.id));const rs=mode?ref.s.join(',')+'|'+(ref.p??'')+'|'+ref.w:'';
  if(!mode||pl.length<2){RK=mode?{mode,ids,rs}:null;return}
  if(!RK||performance.now()<9000){RK={mode,ids,rs};return} // al abrir la app, sin avisos mientras llegan los datos
  const prev=RK;RK={mode,ids,rs};
  if(prev.mode===mode&&prev.rs===rs)return; // solo avisa si cambian los datos (sondeo o escrutinio), no si entra una porra
  const L=pl[0];const nm=p=>p.mine?'Tú':p.n;
  if(prev.mode!==mode){if(mode==='real')flash('📊','¡Llega el escrutinio!',`${L.mine?'Vas primero':'Lidera '+L.e+' '+L.n} con ${L.sc.total} puntos`,'maj');return}
  if(prev.ids.join('|')===ids.join('|'))return;
  if(prev.ids[0]!==ids[0]){const old=pl.find(p=>String(p.id)===prev.ids[0]);
    flash('👑',L.mine?'¡Te pones líder!':`¡${L.n} se pone líder!`,old?`${old.mine?'Te adelanta':'Adelanta a '+old.e+' '+old.n} · ${L.sc.total} puntos`:`${L.sc.total} puntos`,'maj');
    confetti(['#FFC83D','#FFFFFF','#FF9F1C']);return}
  let best=null;pl.forEach((p,i)=>{const j=prev.ids.indexOf(String(p.id));if(j>i&&(!best||j-i>best.d))best={p,i,d:j-i}});
  if(best){const passed=pl[best.i+1];flash('📈',best.p.mine?`¡Subes al ${best.i+1}º!`:`${best.p.n} sube al ${best.i+1}º`,passed?`${passed.mine?'Te adelanta a ti':'Adelanta a '+passed.e+' '+passed.n}`:'','save')}
}

// ---- El destape (desde las 21:00) ----
function lateBadge(p){return p.t>PU_T&&p.t<=LOCK?'<span class="tag2 warn2" title="Entregada o retocada después de los sondeos a pie de urna de las 20:00">🕗 tras las 20:00</span>':''}
function destapeData(pl){
  const n=pl.length;const avg=avgSeats(pl);const dist=(a,b)=>a.reduce((x,v,i)=>x+Math.abs(v-(b[i]||0)),0);
  let rare=null;pl.forEach(p=>{const d=dist(p.s,avg);if(!rare||d>rare.d)rare={p,d}});
  let twins=null;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const d=dist(pl[i].s,pl[j].s);if(!twins||d<twins.d)twins={a:pl[i],b:pl[j],d}}
  const wins={};pl.forEach(p=>{const w=PARTIES[argmax(p.s)].s;wins[w]=(wins[w]||0)+1});
  const pv=pl.filter(p=>p.s[PI.PP]+p.s[PI.VOX]>=MAJ).length;
  const opt=['PP','PSOE','VOX','FA'].map(id=>{const i=PI[id];return {i,hi:pl.reduce((x,y)=>y.s[i]>x.s[i]?y:x),lo:pl.reduce((x,y)=>y.s[i]<x.s[i]?y:x)}});
  return {n,avg,rare,twins,wins,pv,opt};
}
function destapeHTML(){
  const pl=players();if(!locked()||pl.length<2)return '';const D=destapeData(pl);const cols=['PP','PSOE','VOX','FA'];
  const rest=s=>TOTAL-cols.reduce((a,id)=>a+(s[PI[id]]||0),0);
  const winTxt=Object.entries(D.wins).sort((a,b)=>b[1]-a[1]).map(([s,c])=>`${s} ${c}`).join(' · ');
  const rows=pl.map(p=>`<tr${p.mine?' class="me"':''}><td><span class="dn">${p.e} ${esc(p.n)}</span>${lateBadge(p)}</td>${cols.map(id=>`<td class="num">${p.s[PI[id]]}</td>`).join('')}<td class="num">${rest(p.s)}</td></tr>`).join('');
  return `<section class="card" id="destape"><h2>🔓 El destape</h2><p class="small muted">Porras cerradas: esto es lo que ha puesto cada uno.</p>
    <div class="dstats"><div><b class="num">${esc(winTxt)}</b><small>¿quién gana?</small></div><div><b class="num">${D.pv} de ${D.n}</b><small>ven a PP + Vox en 176</small></div></div>
    <div class="dtw"><table class="dt"><thead><tr><th>Porra</th>${cols.map(id=>`<th><i style="background:${PARTIES[PI[id]].c}"></i>${esc(PARTIES[PI[id]].s)}</th>`).join('')}<th>Resto</th></tr></thead>
    <tbody>${rows}<tr class="avg"><td>👥 Media</td>${cols.map(id=>`<td class="num">${D.avg[PI[id]]}</td>`).join('')}<td class="num">${rest(D.avg)}</td></tr></tbody></table></div>
    <div class="award"><span class="e">🦄</span><div><b>La más original:</b> ${D.rare.p.e} ${esc(D.rare.p.n)}<div class="small muted">se aleja ${D.rare.d} escaños de la media del grupo</div></div></div>
    <div class="award"><span class="e">👯</span><div><b>Almas gemelas:</b> ${D.twins.a.e} ${esc(D.twins.a.n)} y ${D.twins.b.e} ${esc(D.twins.b.n)}<div class="small muted">${D.twins.d===0?'¡porras idénticas!':`solo se diferencian en ${D.twins.d} escaños`}</div></div></div>
    <h3 style="margin-top:14px">El más optimista y el más pesimista</h3>
    <table class="opt">${D.opt.map(o=>`<tr><td><b>${esc(PARTIES[o.i].s)}</b></td><td>📈 ${o.hi.e} ${esc(o.hi.n)} <b class="num">${o.hi.s[o.i]}</b></td><td>📉 ${o.lo.e} ${esc(o.lo.n)} <b class="num">${o.lo.s[o.i]}</b></td></tr>`).join('')}</table></section>`;
}
function modalOpen(){return !!($('#modal').innerHTML||$('#welcome').innerHTML)}
function closeModal(){if(CHAT.open){CHAT.open=false;setTimeout(()=>{chatSchedule();drawChatFab()},0)}$('#modal').innerHTML='';clearTimeout(cerT.a);cerT.l.forEach(clearTimeout);cerT.l=[]}
function maybeDestape(){
  if(!locked()||LS.get('p29.dst',false)||modalOpen())return;const pl=players();if(pl.length<2)return;
  LS.set('p29.dst',true);const D=destapeData(pl);
  $('#modal').innerHTML=`<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="dstt"><div class="sheet">
    <h2 id="dstt">🔓 ¡Se abren <span>las porras!</span></h2><p class="small muted">Son las 21:00: ya puedes ver qué ha puesto cada uno.</p>
    <ul class="dlist"><li><span>👥</span><div>Media del grupo<b>${esc(topLine(D.avg,4))}</b></div></li><li><span>🦄</span><div>La más original<b>${D.rare.p.e} ${esc(D.rare.p.n)}</b></div></li><li><span>👯</span><div>Almas gemelas<b>${D.twins.a.e} ${esc(D.twins.a.n)} y ${D.twins.b.e} ${esc(D.twins.b.n)}</b></div></li></ul>
    <div class="row" style="margin-top:16px"><button class="btn primary wide" data-act="godestape">Ver el destape</button><button class="btn" data-act="modalclose">Luego</button></div></div></div>`;
  Snd.fx('whoosh');buzz([30,30,30]);
}

// ---- Ceremonia final ----
const cerT={a:null,l:[]};
function ceremonyDue(){const {pl,real,r}=ranking();return real&&r.x!=null&&r.x>=100&&pl.length>=2&&locked()}
function maybeCeremony(){if(!ceremonyDue()||LS.get('p29.cer',false)||modalOpen())return;LS.set('p29.cer',true);ceremony()}
function ceremony(){
  const {pl,ref,r,real}=ranking();if(pl.length<2||!real||!resFinal(r))return;closeModal();const aw=awards(pl,ref);const top=pl.slice(0,3);
  $('#modal').innerHTML=`<div class="overlay cer" role="dialog" aria-modal="true" aria-labelledby="cert"><div class="sheet cersheet">
    <p class="cerk">${r&&r.x!=null&&r.x<100?`Con el ${fmt(r.x)} % escrutado`:'Resultado final'} · 29N</p><h2 id="cert">Y el <span>Oráculo del 29N</span> es…</h2>
    <div class="cerpod">${[1,0,2].filter(i=>top[i]).map(i=>{const p=top[i];return `<div class="cp c${i+1}" style="grid-column:${i===0?2:i===1?1:3}"><div class="av">${p.e}</div><div class="nm">${esc(p.n)}</div><div class="pt num">${p.sc.total}<small> pts</small></div><div class="blk">${i+1}</div></div>`}).join('')}</div>
    <div class="cerrest">${aw.length?`<div class="ceraw">${aw.map(([e,t,p])=>`<div><span>${e}</span><b>${t}:</b> ${p.e} ${esc(p.n)}</div>`).join('')}</div>`:''}
    <div class="row" style="margin-top:14px"><a class="btn wa wide" href="https://wa.me/?text=${encodeURIComponent(rankingText())}" target="_blank" rel="noopener">Mandar al grupo</a><button class="btn wide" data-act="modalclose">Cerrar</button></div></div></div></div>`;
  const ov=$('#modal .cer');const on=s=>{const e=ov&&ov.querySelector(s);if(e)e.classList.add('on')};
  if(reduceMotion()){['.c3','.c2','.c1','.cerrest'].forEach(on);return}
  const at=(ms,f)=>cerT.l.push(setTimeout(f,ms));
  at(700,()=>{on('.c3');Snd.fx('pick')});at(1900,()=>{on('.c2');Snd.fx('pick')});at(2700,()=>Snd.fx('roll'));
  at(3700,()=>{on('.c1');Snd.fx('maj');buzz([40,40,120]);confetti(['#FFC83D','#FFE08A','#FFFFFF','#FF9F1C'])});at(4500,()=>on('.cerrest'));
}

// ---- Tu porra como imagen ----
function cssv(n,d){try{return getComputedStyle(document.documentElement).getPropertyValue(n).trim()||d}catch(e){return d}}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
async function porraCanvas(p){
  const W=1080,H=1350;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  try{await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))])}catch(e){}
  const D='"Barlow Condensed","Arial Narrow",sans-serif',B='Barlow,system-ui,sans-serif';const gold=cssv('--gold','#FFC83D'),live=cssv('--live','#FF3B4E');
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1a2858');bg.addColorStop(.55,'#0b1330');bg.addColorStop(1,'#050913');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const glow=g.createRadialGradient(W/2,640,40,W/2,640,620);glow.addColorStop(0,'rgba(127,178,255,.20)');glow.addColorStop(1,'rgba(127,178,255,0)');g.fillStyle=glow;g.fillRect(0,0,W,H);
  // cabecera
  g.fillStyle=live;rr(g,64,58,190,52,10);g.fill();g.fillStyle='#fff';g.font=`800 34px ${D}`;g.textBaseline='middle';g.fillText('● 29N 2026',84,85);
  g.fillStyle='rgba(242,244,250,.7)';g.font=`700 32px ${D}`;g.textAlign='right';g.fillText('PACTÓMETRO DEL SOFÁ',W-64,85);g.textAlign='left';
  g.textBaseline='alphabetic';g.fillStyle='#F2F4FA';g.font=`italic 800 122px ${D}`;g.fillText('MI PORRA',60,238);
  g.fillStyle=gold;g.fillText('DEL 29N',60,348);
  g.fillStyle='#F2F4FA';g.font=`700 50px ${B}`;let nm=`${p.e} ${String(p.n||'').trim()}`;while(g.measureText(nm).width>W-128&&nm.length>4)nm=nm.slice(0,-2)+'…';g.fillText(nm,64,424);
  // hemiciclo
  const cx=W/2,cy=880,R=420;let k=0;
  PARTIES.forEach((P,i)=>{g.fillStyle=P.c;for(let j=0;j<p.s[i]&&k<TOTAL;j++){const pt=HEMI[k++];g.beginPath();g.arc(cx+pt.x*R,cy-pt.y*R,12.5,0,Math.PI*2);g.fill()}});
  g.fillStyle='rgba(255,255,255,.12)';for(;k<TOTAL;k++){const pt=HEMI[k];g.beginPath();g.arc(cx+pt.x*R,cy-pt.y*R,12.5,0,Math.PI*2);g.fill()}
  const wi=argmax(p.s);g.textAlign='center';g.fillStyle='#F2F4FA';g.font=`italic 800 96px ${D}`;g.fillText(`${PARTIES[wi].s} ${p.s[wi]}`,cx,cy-40);
  g.fillStyle='rgba(242,244,250,.7)';g.font=`600 30px ${B}`;g.fillText(`gana · mayoría en ${MAJ}`,cx,cy);g.textAlign='left';
  // escaños por partido
  const L=PARTIES.map((P,i)=>({P,v:p.s[i]})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v).slice(0,10);
  let x=64,y=925;g.font=`800 40px ${D}`;
  L.forEach(({P,v})=>{const t=`${P.s} ${v}`;const w=g.measureText(t).width+44;if(x+w>W-64){x=64;y+=72}g.fillStyle=P.c;rr(g,x,y,w,58,14);g.fill();g.fillStyle=txtOn(P.c);g.textBaseline='middle';g.fillText(t,x+22,y+31);g.textBaseline='alphabetic';x+=w+14});
  y+=96;
  // perfil y bloques
  const [pe,pl]=porraPersona(p.s);const pv=p.s[PI.PP]+p.s[PI.VOX];
  g.fillStyle='rgba(255,255,255,.07)';rr(g,64,y,W-128,124,22);g.fill();
  g.fillStyle='#FFFFFF';g.font=`64px ${B}`;g.textBaseline='middle';g.fillText(pe,96,y+64);
  g.fillStyle='rgba(242,244,250,.65)';g.font=`600 28px ${B}`;g.fillText('Perfil de porrista',190,y+40);
  g.fillStyle=gold;g.font=`italic 800 50px ${D}`;g.fillText(pl.toUpperCase(),190,y+88);
  g.textAlign='right';g.fillStyle='rgba(242,244,250,.65)';g.font=`600 28px ${B}`;g.fillText(`PP + Vox: ${pv}`,W-96,y+40);g.fillText(`Participación ${fmt(p.p)} %`,W-96,y+88);g.textAlign='left';g.textBaseline='alphabetic';
  // pie
  g.fillStyle='rgba(242,244,250,.55)';g.font=`600 30px ${B}`;g.textAlign='center';g.fillText(window.P29_WEB?'pactometro-29n.vercel.app':'Pactómetro del Sofá · noche electoral',W/2,H-34);g.textAlign='left';
  return c;
}
let imgURL=null;
async function porraImage(){
  if(!porraOK(me)){toast('Primero completa tu porra');return}
  const c=await porraCanvas(Object.assign({},me,{n:me.n.trim()}));
  const blob=await new Promise(r=>{try{c.toBlob(b=>r(b),'image/png')}catch(e){r(null)}});
  if(imgURL){try{URL.revokeObjectURL(imgURL)}catch(e){}}
  let src='';try{src=blob?(imgURL=URL.createObjectURL(blob)):c.toDataURL('image/png')}catch(e){src=''}
  if(!src){toast('Tu navegador no deja crear la imagen');return}
  let file=null;try{file=blob?new File([blob],'mi-porra-29n.png',{type:'image/png'}):null}catch(e){file=null}
  const canShare=!!(file&&navigator.canShare&&(()=>{try{return navigator.canShare({files:[file]})}catch(e){return false}})());
  ui.imgFile=file;
  $('#modal').innerHTML=`<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="imgt"><div class="sheet imgsheet">
    <h2 id="imgt" style="font-size:28px">Tu porra <span>en imagen</span></h2>
    <img class="pimg" src="${src}" alt="Imagen de tu porra: ${esc(topLine(me.s,5))}">
    <p class="small muted" style="margin:8px 0 0">${canShare?'Compártela directamente o descárgala.':window.P29_WEB?'Descárgala o mantén pulsada la imagen para guardarla.':'Mantén pulsada la imagen para guardarla o compartirla.'}</p>
    <div class="row" style="margin-top:12px">${canShare?'<button class="btn primary wide" data-act="imgshare">Compartir</button>':''}${window.P29_WEB?`<a class="btn wide${canShare?'':' primary'}" href="${src}" download="mi-porra-29n.png">Descargar</a>`:''}<button class="btn" data-act="modalclose">Cerrar</button></div></div></div>`;
  Snd.fx('save');
}
async function shareImg(){const f=ui.imgFile;if(!f)return;try{await navigator.share({files:[f],title:'Mi porra del 29N',text:`🗳️ Mi porra del 29N: ${topLine(me.s,6)}`})}catch(e){}}

// ================= Ranking =================
function ranking(){const r=results();const ex=!r&&EXIT.data?exitSeats():null;
  const ref=r||(ex?{s:ex,p:null,w:'-'.repeat(NPROV)}:{s:POLL_SEATS,p:null,w:POLL_W});
  const pl=players().map(p=>Object.assign({},p,{sc:scoreOf(p,ref)}));pl.sort((a,b)=>b.sc.total-a.sc.total||a.sc.err-b.sc.err);return {pl,real:!!r,pu:!!ex,ref,r}}
function resFinal(r){return !!r&&r.x!=null&&r.x>=100} // resultado cerrado: el anfitrión pone 100 % escrutado
function rankTitle(i,n){if(i===0)return 'Oráculo del 29N';if(n>=4&&i===n-1)return 'Cocina electoral quemada';if(i===1)return 'Demóscopo de barra';if(i===2)return 'Tertuliano titular';return 'Analista de sofá'}
function miniBar(s){return `<div class="mini">${PARTIES.map((P,i)=>s[i]?`<span style="width:${s[i]/TOTAL*100}%;background:${P.c}"></span>`:'').join('')}</div>`}
function awards(pl,ref){
  if(pl.length<2)return [];const A=[];const best=f=>pl.reduce((b,p)=>f(p)>f(b)?p:b);
  const a=best(p=>p.sc.plenos);if(a.sc.plenos>0)A.push(['🎯','Francotirador',a,`${a.sc.plenos} ${a.sc.plenos===1?'partido clavado':'partidos clavados'} al escaño`]);
  const b=best(p=>p.sc.prov);if(b.sc.prov>0)A.push(['🗺️','Mapa de oro',b,`${b.sc.prov/2} provincias acertadas`]);
  let worst=null;pl.forEach(p=>PARTIES.forEach((P,i)=>{const d=p.s[i]-ref.s[i];if(!worst||Math.abs(d)>Math.abs(worst.d))worst={p,P,d}}));
  if(worst&&worst.d!==0)A.push(['🧭','Brújula rota',worst.p,`se fue ${worst.d>0?'por arriba':'por abajo'} con ${esc(worst.P.s)}: ${worst.d>0?'+':''}${worst.d}`]);
  if(ref.p!=null){const c=best(p=>p.sc.part);if(c.sc.part>0)A.push(['🔍','Ojo de halcón',c,`participación a ${fmt(Math.abs(c.p-ref.p))} puntos`])}
  return A;
}
function rankingText(){const {pl,real,pu,r}=ranking();
  let t=`🗳️ PACTÓMETRO DEL SOFÁ · 29N\n${real?(resFinal(r)?'Resultado final':r.x!=null?`Escrutado ${fmt(r.x)} % (provisional)`:'Escrutinio (provisional)'):pu?`Provisional, según el sondeo a pie de urna (${exitName()})`:'Simulación: si las encuestas aciertan'}\n\n`;
  const fin=real&&resFinal(r);pl.forEach((p,i)=>{t+=`${i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1)+'.'} ${p.e} ${p.n} — ${p.sc.total} pts${fin?` (${rankTitle(i,pl.length)})`:''}\n`});return t}
function podiumHTML(pl){
  if(pl.length<2)return '';const order=[1,0,2].filter(i=>pl[i]);const col={0:2,1:1,2:3};
  return `<div class="podium">${order.map(i=>{const p=pl[i];return `<div class="pod p${i+1}" style="grid-column:${col[i]};grid-row:1"><div class="av">${p.e}</div><div class="nm">${esc(p.n)}</div><div class="pt num">${p.sc.total}</div><div class="blk">${i+1}</div></div>`}).join('')}</div>`;
}
function drawRanking(){
  const {pl,real,pu,ref,r}=ranking();const lk=locked();const fin=real&&resFinal(r);
  const rows=pl.map((p,i)=>{const hide=!lk&&!p.mine;return `<div class="rk${i===0?' first':''}"><div class="pos num">${i+1}</div>
    <div class="who"><b>${p.e} ${esc(p.n)}</b>${p.mine?'<span class="tag2">tú</span>':''}${p.localOnly?'<span class="tag2">solo en tu móvil</span>':''}${p.t>LOCK?'<span class="tag2 late">fuera de plazo</span>':lateBadge(p)}
    ${fin?`<div class="t">${rankTitle(i,pl.length)}</div>`:''}
    ${hide?'<div class="bd">🔒 Su porra se destapa a las 21:00</div>':`<div class="bd num">Escaños ${p.sc.esc} (error ${p.sc.err}) · Plenos ${p.sc.plenos*5} · Ganador ${p.sc.win}${pu?'':` · Provincias ${p.sc.prov}`}${real&&r.p!=null?` · Particip. ${p.sc.part}`:''}</div>${miniBar(p.s)}`}</div>
    <div class="pts num">${p.sc.total}<small>puntos</small></div></div>`}).join('');
  const aw=fin&&lk?awards(pl,ref):[];const dst=destapeHTML();
  $('#main').innerHTML=`${dst&&!real&&!pu?dst:''}<section class="card">
    <h2>${fin?'Ranking final':real?'Ranking en directo':pu?'Ranking a pie de urna':'Ranking provisional'}</h2>
    <p class="small muted" style="margin-bottom:8px">${real?(fin?'Resultado final: esta es la puntuación definitiva.':`${r.x!=null?`Con el ${fmt(r.x)} % escrutado.`:'Con el escrutinio que va metiendo el anfitrión.'} Provisional: la puntuación definitiva sale con el resultado final, hacia las 00:00.`):pu?`Con el sondeo a pie de urna de las 20:00 (${esc(exitName())}). Provisional: la puntuación definitiva sale con el resultado real, hacia las 00:00.`:'Aún no hay resultados: así quedaría si la media de encuestas clavase el resultado. La puntuación de verdad sale con el resultado real, hacia las 00:00.'}</p>
    ${podiumHTML(pl)}
    ${rows||`<p class="muted">Nadie ha entregado porra todavía.</p><div class="row" style="margin-top:10px"><button class="btn primary" data-act="tab" data-v="porra">Hacer mi porra</button></div>`}
    ${pl.length?`<div class="row" style="margin-top:12px"><button class="btn primary wide" data-act="copyrank">Copiar ranking para WhatsApp</button>${fin&&pl.length>=2&&lk?'<button class="btn wide" data-act="ceremony">🏆 Ver la ceremonia</button>':''}</div>`:''}
    ${ui.copyText?`<textarea readonly style="margin-top:8px">${esc(ui.copyText)}</textarea>`:''}
  </section>
  ${aw.length?`<section class="card"><h2>Premios de la noche</h2>${aw.map(([e,tt,p,d])=>`<div class="award"><span class="e">${e}</span><div><b>${tt}:</b> ${p.e} ${esc(p.n)}<div class="small muted">${d}</div></div></div>`).join('')}</section>`:''}
  ${dst&&(real||pu)?dst:''}
  <section class="card"><h2>Cómo se puntúa</h2><ul class="small muted" style="margin:0;padding-left:18px;display:grid;gap:4px">
    <li><b>Cuenta el resultado real</b>: el que el anfitrión cierra al 100 % escrutado, hacia las 00:00. Antes, el ranking es provisional y no hay premios.</li>
    <li>Escaños: 100 puntos menos la suma de tus errores en todos los partidos.</li>
    <li>Pleno: +5 por cada partido con escaños que clavas exacto.</li>
    <li>Ganador: +10 si aciertas qué partido saca más escaños.</li>
    <li>Provincias: +2 por cada más votado que aciertas.</li>
    <li>Participación: hasta +10; se pierden 2 por cada punto de error.</li>
    <li>Empate: gana quien tenga menos error en escaños.</li></ul></section>`;
}

// ================= Sala =================
function resEditor(){
  if(!resDraft){const r=results();resDraft=r?{s:r.s.slice(),p:r.p,w:r.w,x:r.x}:{s:Array(NP).fill(0),p:null,w:'-'.repeat(NPROV),x:0}}
  const s=sum(resDraft.s);
  const rows=PARTIES.map((p,i)=>`<div class="srow"><span class="sw" style="background:${p.c}"></span><span class="sname">${esc(p.n)}</span>
    <button data-hold="res" data-i="${i}" data-d="-1" aria-label="Quitar escaño a ${esc(p.s)}">−</button>
    <input id="r-${p.id}" class="seatin" type="text" inputmode="numeric" pattern="[0-9]*" enterkeyhint="next" maxlength="3" autocomplete="off" value="${resDraft.s[i]}" data-act="rset" data-i="${i}" aria-label="Escaños reales de ${esc(p.s)}">
    <button data-hold="res" data-i="${i}" data-d="1" aria-label="Añadir escaño a ${esc(p.s)}">+</button></div>`).join('');
  return `<div class="sumbar${s===TOTAL?' ok':''}" id="rsum"><span>Asignados <b class="num">${s}</b> / 350</span><span>${s===TOTAL?'Completo':'Con escrutado parcial puede no cuadrar'}</span></div>
  <div style="margin-top:6px">${rows}</div>
  <div class="row" style="margin-top:12px;align-items:flex-end">
    <div style="flex:1;min-width:130px"><label class="lbl" for="rx">% escrutado</label><input id="rx" type="text" inputmode="decimal" value="${resDraft.x??''}" data-act="rx"></div>
    <div style="flex:1;min-width:130px"><label class="lbl" for="rp">Participación %</label><input id="rp" type="text" inputmode="decimal" value="${resDraft.p??''}" data-act="rp"></div>
  </div>
  <p class="note">Ve poniendo el % escrutado. Cuando el resultado sea definitivo (hacia las 00:00) pon <b>100</b>: se cierra la porra, salen los premios y la ceremonia.</p>
  <h3 style="margin-top:16px">Más votado por provincia</h3>
  ${mapHTML('res',resDraft.w)}${legendHTML(resDraft.w)}${pickerHTML('res')}`;
}
function updateRSum(){const s=sum(resDraft.s);const el=$('#rsum');if(!el)return;el.className='sumbar'+(s===TOTAL?' ok':'');el.querySelector('b').textContent=s;el.lastElementChild.textContent=s===TOTAL?'Completo':'Con escrutado parcial puede no cuadrar'}
function drawSala(){
  const pl=players();const ri=resultsInfo();const host=hostOK||!db;
  const join=`<section class="card"><h2>Cómo se juega</h2><ol class="steps2">
    <li><span><b>Haz tu porra</b> en 4 pasos: nombre, escaños, provincias y participación.</span></li>
    <li><span><b>Entrégala</b>: ${db&&writeOK!==false?'con el botón Entregar aparece en la sala.':'mándasela al anfitrión con el botón de WhatsApp.'} Hasta las 21:00 del domingo.</span></li>
    <li><span><b>El domingo</b> el anfitrión mete el escrutinio y el ranking se mueve en directo. La puntuación definitiva es la del resultado final, hacia las 00:00.</span></li>
    <li><span><b>Mientras</b>, jugad con el Pactómetro y el simulador de cada provincia.</span></li></ol>
    <div class="row" style="margin-top:14px"><button class="btn primary wide" data-act="tab" data-v="porra">${me.t?'Ver mi porra':'Hacer mi porra'}</button></div></section>`;
  let hostHTML='';
  if(host){
    hostHTML=`<section class="card"><h2>${hostOK?'Panel del anfitrión':'Porras en este móvil'}</h2>
    <p class="small muted" style="margin-bottom:10px">Pega aquí los mensajes de WhatsApp con porras; puedes pegar varios de golpe. ${db?'Se guardan en la sala y los ve todo el mundo.':'Se guardan en este móvil.'}</p>
    <label class="lbl" for="imp">Mensajes con códigos PORRA29N</label><textarea id="imp" placeholder="🗳️ Mi porra del 29N (Ana): PP 130 · PSOE 118 …&#10;PORRA29N-eyJ2Ijox…"></textarea>
    <div class="row" style="margin-top:8px"><button class="btn primary wide" data-act="import">Añadir porras</button></div>
    <h3 style="margin-top:16px">Porras entregadas (${pl.length})</h3>
    <div class="plist">${pl.map(p=>`<div class="it"><span>${p.e} ${esc(p.n)}${p.t>LOCK?'<span class="tag2 late">fuera de plazo</span>':''}${p.localOnly?'<span class="tag2">solo en tu móvil</span>':''}</span>${p.localOnly||(p.mine&&!p.imported)?'':`<button class="btn small danger" data-act="delporra" data-v="${esc(p.id)}">Quitar</button>`}</div>`).join('')||'<span class="muted small">Ninguna todavía.</span>'}</div></section>`;
  }
  const canShared=hostOK&&db;
  const resNote=canShared?'Lo que guardes aquí lo ve todo el mundo al momento y mueve el ranking. Ve actualizándolo con el escrutinio de Interior.'
    :(ri&&ri.shared?'El anfitrión ya está metiendo los resultados: los ves en el Ranking.':'Si nadie publica resultados en la sala, mételos tú aquí para ver tu puntuación. Solo los verás tú.');
  const showEditor=canShared||!(ri&&ri.shared);
  $('#main').innerHTML=`${join}${hostHTML}
  <section class="card"><h2>${canShared?'Resultados para todos':'Resultados en este móvil'}</h2><p class="small muted" style="margin-bottom:10px">${resNote}</p>
  ${showEditor?resEditor()+`<div class="row" style="margin-top:14px"><button class="btn primary wide" data-act="saveres">${canShared?'Publicar resultados':'Guardar resultados'}</button><button class="btn danger" data-act="clearres">Borrar</button></div>`:''}</section>
  <section class="card"><h2>Estado de la sala</h2><p class="small muted">${
    conn==='live'&&window.P29_WEB?(hostOK?'Eres el anfitrión en este móvil: puedes meter resultados, añadir porras que te lleguen por WhatsApp y quitar porras. Al grupo pásale el enlace normal, sin tu clave.':'Conectado a la sala en directo: cualquiera con el enlace entrega su porra y ve el ranking.')
    :conn==='live'?(hostOK?'Estás conectado como anfitrión. Comparte este artefacto con un enlace: quien entre con su cuenta de Claude verá las porras y el ranking en directo; para que guarden su porra ellos mismos, invítalos como editores. El resto juega en su móvil y te manda el código.':(writeOK===false?'Ves la sala en directo, pero no puedes escribir en ella: manda tu porra al anfitrión por WhatsApp.':'Conectado a la sala en directo.'))
    :conn==='loading'?'Conectando…':conn==='stale'?'La sala no responde todavía; lo que ves puede estar desfasado.':'Sin conexión a la sala: todo se guarda en este móvil. Manda tu porra por WhatsApp al anfitrión.'}</p></section>`;
}

// ================= Bienvenida =================
function drawWelcome(){
  if(LS.get('p29.seen',false)){$('#welcome').innerHTML='';return}
  $('#welcome').innerHTML=`<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="wt"><div class="sheet">
    <h2 id="wt">Bienvenido a la <span>noche electoral</span></h2>
    <ol class="steps2" style="margin-top:12px">
      <li><span><b>Haz tu porra</b>: escaños, provincias y participación. Dos minutos.</span></li>
      <li><span><b>Mándala al grupo</b> con un botón de WhatsApp.</span></li>
      <li><span><b>El domingo</b>, ranking en directo según avanza el escrutinio y puntuación definitiva con el resultado final.</span></li></ol>
    <label class="switch" for="wmusic"><span>🎵 Con musiquita</span><input type="checkbox" id="wmusic" checked></label>
    <div class="row"><button class="btn primary wide" data-act="welcome" data-v="porra">Hacer mi porra</button><button class="btn wide" data-act="welcome" data-v="pacto">Cotillear primero</button></div>
  </div></div>`;
}

// ================= Dibujo general =================
function draw(anim){drawTabs();({pacto:drawPacto,sondeos:drawSondeos,noticias:drawNoticias,porra:drawPorra,provincias:drawProv,ranking:drawRanking,sala:drawSala}[ui.tab])();
  const m=$('#main');if(anim){m.classList.remove('enter');void m.offsetWidth;m.classList.add('enter')}}
function drawAll(){pending=false;drawHeader();draw()}
function softDraw(){const a=document.activeElement;if(a&&$('#main').contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)){pending=true;drawHeader();return}drawAll()}
document.addEventListener('focusout',()=>{setTimeout(()=>{if(pending)softDraw()},0)});
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;t.style.animation='none';void t.offsetWidth;t.style.animation='';clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600)}
function saveMeLocal(){LS.set('p29.me',me)}
function setTab(k,push){if(k==='provincias'){k='porra';ui.mapOpen=true;ui.map4=true}if(!VIEWS.includes(k))return;const changed=ui.tab!==k;ui.tab=k;setTimeout(()=>{try{drawChatFab()}catch(e){}},0);ui.pick=null;ui.copyText=null;if(k==='porra'&&!locked())ui.step=me.t?4:(ui.step||1);
  if(push){try{history.replaceState(null,'','#'+k)}catch(e){}}draw(changed);window.scrollTo({top:0,behavior:reduceMotion()?'auto':'smooth'});if(changed)Snd.fx('nav')}
async function copy(text){try{await navigator.clipboard.writeText(text);ui.copyText=null;toast('Copiado');Snd.fx('pick');return true}catch(e){ui.copyText=text;draw();return false}}

// ================= Acciones =================
async function saveMine(){
  if(saving||locked()||!porraOK(me))return;me.n=me.n.trim();me.t=Date.now();saveMeLocal();
  if(db&&myId&&writeOK!==false){saving=true;
    try{await db.doc('porras/'+myId).set(Object.assign({},cleanPorra(me),{src:'self'}));toast('¡Porra entregada en la sala!');Snd.fx('save');confetti(['#FFC83D','#7FB2FF'])}
    catch(e){if(e&&e.code==='invalid_argument')writeOK=false;toast(e&&e.code==='quota_exceeded'?'La sala está llena':'No puedes escribir en la sala: mándala por WhatsApp')}
    finally{saving=false}}
  else{toast('Guardada. Ahora mándala por WhatsApp');Snd.fx('save')}
  drawAll();
}
async function importCodes(){
  const txt=($('#imp')||{}).value||'';const {out,bad}=decodeAll(txt);let added=0,late=0;
  if(!out.length){toast(bad?'Hay códigos rotos: pide que te los reenvíen':'No encuentro ningún código PORRA29N');return}
  for(const f of out){const id='imp-'+hashStr(f.code);if(f.o.t>LOCK)late++;
    if(db){try{await db.doc('porras/'+id).set(Object.assign({},f.o,{src:'import'}));added++}catch(e){if(e&&e.code==='quota_exceeded'){toast('La sala está llena');break}}}
    else{localImports[id]=f.o;added++}}
  if(!db)LS.set('p29.imp',localImports);
  toast(`${added} ${added===1?'porra añadida':'porras añadidas'}${late?` (${late} fuera de plazo)`:''}${bad?` · ${bad} con error`:''}`);Snd.fx('save');
  if($('#imp'))$('#imp').value='';drawAll();
}
async function delPorra(id){
  if(db){try{await db.doc('porras/'+id).delete();toast('Porra quitada')}catch(e){toast('No se ha podido quitar')}}
  else{delete localImports[id];LS.set('p29.imp',localImports);drawAll()}
}
async function saveRes(){
  const body={s:resDraft.s.slice(),p:resDraft.p,w:resDraft.w,x:resDraft.x,t:Date.now()};
  if(hostOK&&db){if(saving)return;saving=true;try{await db.doc('resultados/oficial').set(body);toast('Resultados publicados para todos');Snd.fx('save')}catch(e){toast('No se han podido publicar')}finally{saving=false}}
  else{localRes=body;LS.set('p29.res',localRes);toast('Resultados guardados en tu móvil');Snd.fx('save')}
  ui.scen='res';drawAll();
}
async function clearRes(){
  if(hostOK&&db){try{await db.doc('resultados/oficial').delete()}catch(e){}}
  localRes=null;LS.set('p29.res',null);resDraft=null;ui.pick=null;toast('Resultados borrados');drawAll();
}
function cycle(id){const st=ui.coal[id];const nx=!st?'si':st==='si'?'abs':null;coalChange(()=>{if(nx)ui.coal[id]=nx;else delete ui.coal[id];ui.pactName=''},nx==='si'?'si':nx==='abs'?'abs':'no')}
function loco(){
  if(ui.rolling)return;ui.rolling=true;
  const seats=scenSeats(curScen());const idx=PARTIES.map((p,i)=>i).filter(i=>seats[i]>0);
  for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
  const coal={};let s=0;for(const i of idx){if(s>=MAJ)break;coal[PARTIES[i].id]='si';s+=seats[i]}
  const rest=idx.filter(i=>!coal[PARTIES[i].id]);if(rest.length&&Math.random()<.5)coal[PARTIES[rest[0]].id]='abs';
  const name=PACT_NAMES[Math.floor(Math.random()*PACT_NAMES.length)];
  const apply=()=>{ui.rolling=false;ui.coal={};coalChange(()=>{ui.coal=coal;ui.pactName=name})};
  const chips=[...document.querySelectorAll('.pchip')];
  if(reduceMotion()||!chips.length){apply();return}
  Snd.fx('roll');let n=0;const iv=setInterval(()=>{chips.forEach(c=>c.classList.remove('flash'));chips[Math.floor(Math.random()*chips.length)].classList.add('flash');Snd.fx('tick');if(++n>=14){clearInterval(iv);apply()}},80);
}
function stepSeat(kind,i,d){
  if(kind==='prov'){const k=ui.sel;if(k==null||locked())return false;const a=me.ps[k]||Array(NP).fill(0);const n=PROV[k][3];
    if(d>0&&sum(a)>=n)return false;const before=a[i];const nv=setPS(k,i,before+d);if(nv===before)return false;
    const inp=$('#p-'+PARTIES[i].id);if(inp)inp.value=nv;refreshProvLive(k);return true}
  const arr=kind==='me'?me.s:resDraft.s;const nv=kind==='me'?capSeat(i,arr[i]+d):clampInt(arr[i]+d,0,TOTAL);if(nv===arr[i])return false;arr[i]=nv;
  const inp=$((kind==='me'?'#s-':'#r-')+PARTIES[i].id);if(inp)inp.value=nv;
  if(kind==='me'){saveMeLocal();refreshPorraLive(true)}else updateRSum();return true;
}
let holdT=null,holdI=null;
function stopHold(){clearTimeout(holdT);clearInterval(holdI);holdT=holdI=null}
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('[data-hold]');if(!b||b.disabled)return;e.preventDefault();
  const kind=b.dataset.hold,i=+b.dataset.i,d=+b.dataset.d;if(stepSeat(kind,i,d))Snd.fx('tick');
  let n=0;stopHold();holdT=setTimeout(()=>{holdI=setInterval(()=>{n++;if(!stepSeat(kind,i,d*(n>24?5:1)))stopHold()},70)},380);
});
['pointerup','pointercancel','blur'].forEach(ev=>window.addEventListener(ev,stopHold));

document.addEventListener('click',e=>{
  const h=e.target.closest('[data-hold]');if(h){if(e.detail===0)stepSeat(h.dataset.hold,+h.dataset.i,+h.dataset.d);return}
  const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;
  switch(a){
    case 'snd':Snd.setWanted(!Snd.wanted);drawSnd();toast(Snd.wanted?'🎵 Música puesta':'Música quitada');break;
    case 'welcome':{const on=$('#wmusic')&&$('#wmusic').checked;LS.set('p29.seen',true);Snd.setWanted(on);drawSnd();$('#welcome').innerHTML='';setTab(t.dataset.v,true);break}
    case 'tab':setTab(t.dataset.v,true);break;
    case 'puscen':ui.scen='pu';ui.coal={};ui.pactName='';setTab('pacto',true);break;
    case 'modalclose':closeModal();break;
    case 'chatopen':openChat();break;
    case 'chatclose':closeChat();break;
    case 'chatreact':chatSend(t.dataset.v);break;
    case 'chatstktoggle':{const tr=$('#stktray');if(tr){tr.hidden=!tr.hidden}}break;
    case 'chatgif':chatSend(`::g:${t.dataset.v}::`);{const tr=$('#stktray');if(tr)tr.hidden=true}break;
    case 'chatstk':chatSend(`::st:${t.dataset.v}::`);{const tr=$('#stktray');if(tr)tr.hidden=true}break;
    case 'ytplay':{const id=t.dataset.v;if(/^[A-Za-z0-9_-]{11}$/.test(id))t.outerHTML=`<iframe class="ytf" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Vídeo de YouTube"></iframe>`}break;
    case 'chatdel':if(window.P29_CHAT&&CHAT.host){window.P29_CHAT.del(+t.dataset.v).then(()=>{CHAT.msgs=CHAT.msgs.filter(m=>m.id!==+t.dataset.v);renderChat(true);toast('Mensaje borrado')}).catch(()=>toast('No se ha podido borrar'))}break;
    case 'fixsmall':if(locked())break;me.s=fixedSmall(me.s);ui.bigTouch=[];saveMeLocal();closeModal();if(me.t){saveMine()}else{drawPorra()}toast('Pequeños arreglados');break;
    case 'oddok':LS.set('p29.oddack',me.s.join(','));closeModal();{const ob=$('#oddbox');if(ob)ob.innerHTML=''}if(ui.tab==='porra'&&ui.step===4)drawPorra();break;
    case 'godestape':closeModal();setTab('ranking',true);setTimeout(()=>{const d=$('#destape');if(d)d.scrollIntoView({behavior:reduceMotion()?'auto':'smooth',block:'start'})},60);break;
    case 'ceremony':ceremony();break;
    case 'porraimg':porraImage();break;
    case 'imgshare':shareImg();break;
    case 'scen':break;
    case 'cyc':cycle(t.dataset.p);break;
    case 'preset':coalChange(()=>{ui.coal={};PRESETS[t.dataset.v].si.forEach(id=>ui.coal[id]='si');ui.pactName=PRESETS[t.dataset.v].l},'si');break;
    case 'combo':coalChange(()=>{ui.coal={};t.dataset.v.split(',').forEach(id=>ui.coal[id]='si');ui.pactName=''},'si');window.scrollTo({top:0,behavior:reduceMotion()?'auto':'smooth'});break;
    case 'clear':coalChange(()=>{ui.coal={};ui.pactName=''},'whoosh');break;
    case 'loco':loco();break;
    case 'step':{const v=+t.dataset.v;if(v<1||v>4)break;if(v>ui.step&&!stepDone(ui.step)&&ui.step<3)break;ui.step=v;ui.pick=null;drawPorra();window.scrollTo({top:0,behavior:reduceMotion()?'auto':'smooth'});Snd.fx('nav');break}
    case 'avatar':me.e=t.dataset.v;saveMeLocal();Snd.fx('pick');document.querySelectorAll('.avatars button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===me.e));break;
    case 'fit':me.s=scaleTo(me.s,TOTAL);saveMeLocal();drawPorra();Snd.fx('pick');break;
    case 'frompoll':me.s=POLL_SEATS.slice();saveMeLocal();drawPorra();break;
    case 'zero':me.s=Array(NP).fill(0);saveMeLocal();drawPorra();break;
    case 'wpoll':me.w=POLL_W;saveMeLocal();ui.pick=null;drawPorra();break;
    case 'wclear':me.w='-'.repeat(NPROV);saveMeLocal();ui.pick={ctx:'me',k:0};drawPorra();break;
    case 'tile':{const k=+t.dataset.k,ctx=t.dataset.ctx;Snd.fx('pick');
      if(ctx==='view'){ui.sel=ui.sel===k?null:k;drawProv();if(ui.sel!=null)setTimeout(()=>{const c=$('#provdet');if(c)c.scrollIntoView({behavior:reduceMotion()?'auto':'smooth',block:'start'})},30)}
      else{if(ctx==='me'&&locked())break;ui.pick={ctx,k};draw();setTimeout(()=>{const p=$('#picker');if(p)p.scrollIntoView({behavior:reduceMotion()?'auto':'smooth',block:'nearest'})},30)}break}
    case 'pick':{const ctx=t.dataset.ctx;const k=ui.pick.k;const ch=t.dataset.p?CH[PI[t.dataset.p]]:'-';
      if(ctx==='me'){me.w=me.w.slice(0,k)+ch+me.w.slice(k+1);saveMeLocal()}else{resDraft.w=resDraft.w.slice(0,k)+ch+resDraft.w.slice(k+1)}
      ui.pick=k+1<NPROV?{ctx,k:k+1}:null;Snd.fx('pick');draw();break}
    case 'pickskip':{const ctx=t.dataset.ctx;const k=ui.pick.k;ui.pick=k+1<NPROV?{ctx,k:k+1}:null;draw();break}
    case 'pickclose':ui.pick=null;draw();break;
    case 'save':saveMine();break;
    case 'wa':if(!porraOK(me)||locked()){e.preventDefault();break}if(!me.t)saveMine();break;
    case 'copycode':{if(!me.t){me.t=Date.now();saveMeLocal()}copy(encodePorra(cleanPorra(me)));break}
    case 'ppreset':{me.s=porraPreset(t.dataset.v);refreshPorraLive();const l=(PORRA_PRESETS.find(x=>x[0]===t.dataset.v)||[0,''])[1];toast(t.dataset.v==='dados'?'🎲 ¡Dados tirados! Retócalo a tu gusto':'Cargada: '+l);Snd.fx(t.dataset.v==='dados'?'roll':'pick');break}
    case 'duel':{const k=+t.dataset.k;me.w=me.w.slice(0,k)+CH[PI[t.dataset.p]]+me.w.slice(k+1);saveMeLocal();t.closest('.dopts').querySelectorAll('.dopt').forEach(b=>{const on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});{const mb=$('#mapbox');if(mb&&mapMode()==='me'&&!locked())mb.innerHTML=mapBoxHTML()}Snd.fx('pick');break}
    case 'scq':ui.scen=t.dataset.v;drawPacto();Snd.fx('whoosh');break;
    case 'newsref':loadNews(true);break;
    case 'newssrc':NEWS.src=t.dataset.v;drawNoticias();Snd.fx('nav');break;
    case 'trk':ui.trk=t.dataset.v;drawSondeos();Snd.fx('nav');break;
    case 'psort':ui.psort=t.dataset.v;drawSondeos();Snd.fx('nav');break;
    case 'pollscen':ui.scen='poll:'+t.dataset.v;ui.coal={};ui.pactName='';setTab('pacto',true);break;
    case 'mapmode':ui.mapMode=t.dataset.v;ui.pick=null;drawProv();Snd.fx('nav');break;
    case 'gomap':ui.step=3;ui.mapOpen=true;ui.mapMode='seats';ui.pick=null;drawPorra();Snd.fx('nav');setTimeout(()=>{const z=$('#provzone');if(z)z.scrollIntoView({behavior:reduceMotion()?'auto':'smooth',block:'start'})},30);break;
    case 'provnav':{const k=((ui.sel??-1)+(+t.dataset.d)+NPROV)%NPROV;ui.sel=k;drawProv();Snd.fx('pick');setTimeout(()=>{const c=$('#provdet');if(c)c.scrollIntoView({behavior:reduceMotion()?'auto':'smooth',block:'start'})},30);break}
    case 'pclear':if(ui.sel!=null&&!locked()){delete me.ps[ui.sel];saveMeLocal();drawProv();toast('Provincia vaciada')}break;
    case 'psuse':{const st=psStats();if(st.full!==NPROV||locked())break;me.s=st.tot.slice();saveMeLocal();toast(me.t?'Escaños actualizados: entrega otra vez tu porra':'Escaños pasados a tu porra');Snd.fx('save');ui.step=4;setTab('porra',true);break}
    case 'copyrank':copy(rankingText());break;
    case 'import':importCodes();break;
    case 'delporra':delPorra(t.dataset.v);break;
    case 'saveres':saveRes();break;
    case 'clearres':clearRes();break;
  }
});
document.addEventListener('input',e=>{
  const t=e.target;const a=t.dataset&&t.dataset.act;if(!a)return;
  if(a==='nick'){me.n=t.value.slice(0,24);saveMeLocal();const n=$('#wizNext');if(n&&ui.step===1)n.disabled=!me.n.trim()}
  else if(a==='part'){me.p=Math.round(+t.value*10)/10;$('#partv').textContent=fmt(me.p)+' %';const pl=$('#partlbl');if(pl)pl.textContent=partLabel(me.p);saveMeLocal()}
  else if(a==='big'){setBig(t.dataset.p,+t.value);schedLive()}
  else if(a==='pset'){const k=ui.sel;if(k==null)return;const clean=t.value.replace(/\D/g,'').slice(0,2);if(clean!==t.value)t.value=clean;setPS(k,+t.dataset.i,clean===''?0:+clean);refreshProvLive(k)}
  else if(a==='setseat'||a==='rset'){const clean=t.value.replace(/\D/g,'').slice(0,3);if(clean!==t.value)t.value=clean;const i=+t.dataset.i;const v=clean===''?0:clampInt(clean,0,TOTAL);
    if(a==='setseat'){me.s[i]=capSeat(i,v);if(me.s[i]!==v){t.value=me.s[i];toast(`${PARTIES[i].s} solo se presenta donde se reparten ${TMAX[PARTIES[i].id]} escaños`)}refreshPorraLive(true)}else{resDraft.s[i]=v;updateRSum()}}
  else if(a==='rx'||a==='rp'){const v=parseFloat(String(t.value).replace(',','.'));const ok=isFinite(v)?Math.max(0,Math.min(100,v)):null;if(a==='rx')resDraft.x=ok;else resDraft.p=ok}
});
document.addEventListener('change',e=>{
  const t=e.target;const a=t.dataset&&t.dataset.act;if(!a)return;
  if(a==='setseat'){const i=+t.dataset.i;me.s[i]=capSeat(i,t.value);t.value=me.s[i];saveMeLocal();updateSum()}
  else if(a==='rset'){const i=+t.dataset.i;resDraft.s[i]=clampInt(t.value,0,TOTAL);t.value=resDraft.s[i];updateRSum()}
  else if(a==='pset'&&ui.sel!=null){const a2=me.ps[ui.sel];t.value=a2?a2[+t.dataset.i]:0}
  else if(a==='scen'){ui.scen=t.value;drawPacto();Snd.fx('whoosh')}
  else if(a==='part'&&ui.tab==='porra'){drawPorra()}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='nick'&&me.n.trim()){ui.step=2;drawPorra()}});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||!t.classList||!t.classList.contains('seatin'))return;e.preventDefault();
  const all=[...document.querySelectorAll('.seatin')];const j=all.indexOf(t);if(j>=0&&j<all.length-1)all[j+1].focus();else t.blur()});
document.addEventListener('focusin',e=>{const t=e.target;if(/^(INPUT|TEXTAREA)$/.test(t.tagName)&&t.type!=='range'&&t.type!=='checkbox')document.body.classList.add('typing');
  if(t.classList&&t.classList.contains('seatin')){const v0=t.value;try{t.select()}catch(_){}setTimeout(()=>{if(t.value===v0&&document.activeElement===t)try{t.select()}catch(_){}},0)}});
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!a||!/^(INPUT|TEXTAREA)$/.test(a.tagName))document.body.classList.remove('typing')},0));
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.matches&&d.matches('details.fine')&&d.dataset.k)ui[d.dataset.k]=d.open},true);
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if((VIEWS.includes(h)&&h!==ui.tab)||h==='provincias')setTab(h,false)});
// La música arranca con el primer toque si el jugador la dejó puesta
const unlock=()=>{if(Snd.wanted&&!Snd.playing&&!document.hidden)Snd.start()};
window.addEventListener('pointerup',unlock);window.addEventListener('keydown',unlock);
document.addEventListener('visibilitychange',()=>{if(document.hidden)Snd.pause();else if(Snd.wanted&&LS.get('p29.seen',false))Snd.start()});

// ================= Sala compartida (db) =================
async function initCaps(){
  const C=window.claude;if(!C||typeof C.use!=='function'){conn='local';drawAll();return}
  const timer=setTimeout(()=>{if(conn==='loading'){conn=db?'stale':'local';softDraw()}},10000);
  try{user=await C.use('user')}catch(e){user=null}
  try{db=await C.use('db')}catch(e){db=null}
  if(user){try{myId=await user.id()}catch(e){}
    try{hostOK=!!(await user.isOwner())||!!(await user.canEdit())}catch(e){}
    try{const c=await user.can('data.write');writeOK=c==null?null:!!c}catch(e){}}
  if(!db){clearTimeout(timer);conn='local';drawAll();return}
  db.collection('porras').onSnapshot(snap=>{
    sharedPorras=snap.docs.filter(d=>d.exists).map(d=>Object.assign({id:d.id},d.data()));
    if(!snap.metadata.fromCache){clearTimeout(timer);conn='live'}else if(conn==='loading')conn='live';
    softDraw();
  },err=>{clearTimeout(timer);conn='local';softDraw()});
  db.doc('resultados/oficial').onSnapshot(snap=>{const prev=validRes(sharedRes);sharedRes=snap.exists?snap.data():null;if(!prev&&validRes(sharedRes))ui.scen='res';softDraw()},err=>{});
}

// ================= Arranque =================
(function start(){const h=location.hash.slice(1);if(VIEWS.includes(h))ui.tab=h;else if(h==='provincias'){ui.tab='porra';ui.mapOpen=true;ui.map4=true}drawClock();drawAll();drawWelcome();initCaps();setInterval(drawClock,10000);setInterval(drawHeader,60000);setTimeout(()=>loadNews(),1500);loadExit();loadDirecto();setInterval(()=>{if(!document.hidden){loadExit();loadDirecto()}},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){loadExit();loadDirecto()}});$('#flash').addEventListener('click',()=>{$('#flash').hidden=true});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal').innerHTML){if(CHAT.open)closeChat();else closeModal()}});document.addEventListener('change',e=>{if(e.target&&e.target.id==='chatfile'&&e.target.files&&e.target.files[0])chatUpload(e.target.files[0])});document.addEventListener('submit',e=>{if(e.target&&e.target.id==='chatform'){e.preventDefault();const i=$('#chatmsg');chatSend(i?i.value:'')}});if(window.P29_CHAT){chatPoll().then(chatSchedule)}setInterval(()=>{if(!document.hidden)loadNews(true)},120000)})();
