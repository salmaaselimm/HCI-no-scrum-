/* AKWA — CSEN 909 Milestone 3 coded prototype.
   Every screen mirrors the Figma hi-fi frame of the same code (S0, T3, P2 …).
   Elements with data-go navigate, data-say read text aloud (Web Speech API),
   data-toggle switch on/off. AI output is simulated, as the brief allows. */

// ---------- icons ----------
const P = {
  speaker:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  play:'<polygon points="7 4 19 12 7 20 7 4"/>',
  star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  chevR:'<polyline points="9 18 15 12 9 6"/>', chevD:'<polyline points="6 9 12 15 18 9"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  trophy:'<path d="M6 9H4a2 2 0 0 1 0-4h2"/><path d="M18 9h2a2 2 0 0 0 0-4h-2"/><path d="M6 3h12v7a6 6 0 0 1-12 0z"/><path d="M12 16v4"/><path d="M8 21h8"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  arrowL:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  trendUp:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.2l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  settings:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>',
  scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  pencil:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  sparkle:'<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
  help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
  zoom:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"/>'
};
const ic=(n,s=24,c='currentColor',f=false)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f?c:'none'}" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

// ---------- helpers ----------
const V = n => `var(--${n})`;
const circ=(n,{d=48,bg='wh',c='g9',border=true,is=22,f=false,go,say,extra=''}={})=>`<div class="circ" ${go?`data-go="${go}"`:''} ${say?`data-say="${say}"`:''} role="${go||say?'button':'img'}" tabindex="${go||say?0:-1}" style="width:${d}px;height:${d}px;background:${V(bg)};${border?'':'border:none;'}color:${V(c)}">${ic(n,is,V(c),f)}${extra}</div>`;
const ra=(say,d=48)=>`<div class="circ ra" data-say="${say}" role="button" tabindex="0" aria-label="Read aloud" style="width:${d}px;height:${d}px">${ic('speaker',d*.46,V('ind'))}</div>`;
const btn=(label,{bg='ind',c='wh',border,icon,size=18,h=56,px=26,go,cls='',say}={})=>`<div class="btn ${cls}" ${go?`data-go="${go}"`:''} ${say?`data-say="${say}"`:''} role="button" tabindex="0" style="background:${V(bg)};color:${V(c)};font-size:${size}px;height:${h}px;padding:0 ${px}px;${border?`border:1.5px solid ${V(border)};`:''}">${icon&&icon!=='chevR'?ic(icon,size+4,V(c)):''}${label}${icon==='chevR'?ic(icon,size+4,V(c)):''}</div>`;
const tbtn=(label,{kind='primary',icon,size=14,go,kbd,cls=''}={})=>{const S={primary:['ind','wh'],soft:['indt','ind'],secondary:['wh','g9','g3'],disabled:['g2','g5'],danger:['red','wh']}[kind];return `<div class="tbtn ${cls}" ${go?`data-go="${go}"`:''} role="button" tabindex="0" style="background:${V(S[0])};color:${V(S[1])};font-size:${size}px;${S[2]?`border-color:${V(S[2])}`:''}">${icon?ic(icon,16,V(S[1])):''}${label}${kbd?`<span class="kbd" style="${kind==='primary'?'background:#7474E0;color:#fff':''}">${kbd}</span>`:''}</div>`;};
const chip=(label,{bg='g1',c='g7',icon,size=13}={})=>`<span class="chip" style="background:${V(bg)};color:${V(c)};font-size:${size}px">${icon?ic(icon,size+3,V(c)):''}${label}</span>`;
const ST={check:['Check this','ambt','amb','eye'],fine:['Probably fine','grnt','grn','check'],done:['Teacher-confirmed','indt','ind','check'],flag:['Proposed red flag','redt','red','flag'],read:['Possible reading issue','indt','ind','file']};
const st=k=>chip(ST[k][0],{bg:ST[k][1],c:ST[k][2],icon:ST[k][3],size:12});
const PAT=[.35,.6,.9,.5,.75,1,.45,.7,.3,.85,.55,.95,.4,.65];
const wave=(n=28,h=28,c='ind',w=4)=>`<div class="wave">${Array.from({length:n},(_,i)=>`<i style="width:${w}px;height:${Math.max(4,Math.round(h*PAT[i%14]))}px;background:${c.startsWith('#')?c:V(c)}"></i>`).join('')}</div>`;
const avatar=(d,ini,bg='#FFE1B8',c='#9A5B13',ring)=>`<div class="circ" style="width:${d}px;height:${d}px;background:${bg};border:${ring?`5px solid ${V('ind')}`:'none'};font:800 ${Math.round(d*.42)}px Nunito;color:${c}">${ini}</div>`;
const lang=()=>`<div class="row" style="padding:4px;border-radius:999px;background:#fff;border:1.5px solid var(--g2)" data-lang><span class="chip" data-pick="EN" style="background:${S.lang==='EN'?V('ind'):'transparent'};color:${S.lang==='EN'?'#fff':V('g5')};font-size:14px;font-weight:800">EN</span><span class="chip" data-pick="DE" style="background:${S.lang==='DE'?V('ind'):'transparent'};color:${S.lang==='DE'?'#fff':V('g5')};font-size:14px;font-weight:800">DE</span></div>`;
const bell=(go,n)=>`<div style="position:relative">${circ('bell',{d:52,go})}${n?`<span class="badge">${n}</span>`:''}</div>`;
const t=(s,size=16,w=400,c='g9',extra='')=>`<span style="font-size:${size}px;font-weight:${w};color:${V(c)};${extra}">${s}</span>`;
const fracBar=(n,k,w=220)=>`<div class="row" style="gap:4px">${Array.from({length:n},(_,i)=>`<i style="display:block;width:${(w-4*(n-1))/n}px;height:44px;border-radius:8px;border:2px solid var(--cor);background:${i<k?V('cor'):'#fff'}"></i>`).join('')}</div>`;
const toggle=(on,sm)=>`<div class="toggle ${on?'on':''} ${sm?'sm':''}" data-toggle role="switch" aria-checked="${on}" tabindex="0"></div>`;

// state
const S={lang:'EN',pics:1,mark:'1',reason:'Partly correct reasoning',who:'adam'};

const LOGO=(h=52,extra='')=>`<img class="applogo" src="img/nagahny-kids.png" alt="NAGAHNY logo" style="height:${h}px;${extra}">`;
// ---------- STUDENT ----------
function S0(err){
  const pics=[['star','amb','ambt'],['heart','cor','cort'],['sun','#E0A100','#FFF7D1'],['moon','ind','indt']];
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--cream)">
  <div class="row">${lang()}<div class="sp"></div>${ra('Who are you? Tap your picture.')}</div>
  <div class="col ctr" style="gap:6px">${t('Who are you?',40,800)}${t('Tap your picture',20,400,'g5')}</div>
  <div class="row ctr" style="gap:28px">${[['A','Adam','#FFE1B8','#9A5B13',1],['E','Emma','#D7F0E4','#1E7A52'],['L','Leo','#DCE6FF','#3448A8'],['M','Mia','#FDE0EC','#A3305E'],['N','Noah','#E8E1FF','#5B3FB0']].map(([i,n,b,c,sel])=>`<div class="col ctr" style="gap:8px">${avatar(sel?104:96,i,b,c,sel)}${t(n,18,sel?800:700,sel?'ind':'g7')}</div>`).join('')}</div>
  <div class="card col ctr" style="gap:14px;padding:24px">
    <div class="row" style="gap:10px">${t('Adam, tap your secret picture',22,800)}${ra('Adam, tap your secret picture')}</div>
    <div class="row" style="gap:20px">${pics.map(([n,c,b],i)=>{const col=c.startsWith('#')?c:V(c);const wrong=err&&i===1;const sel=!err&&i===0&&S.pics>0;return `<div data-pick-pic="${i}" role="button" tabindex="0" style="position:relative;width:116px;height:104px;border-radius:24px;background:${b.startsWith('#')?b:V(b)};display:flex;align-items:center;justify-content:center;cursor:pointer;border:${wrong?`5px solid ${V('cor')}`:sel?`4px solid ${V('ind')}`:'4px solid transparent'}">${ic(n,52,col,true)}${wrong?`<span style="position:absolute;top:-12px;right:-12px;width:34px;height:34px;border-radius:17px;background:var(--cor);border:3px solid #fff;display:flex;align-items:center;justify-content:center">${ic('x',18,'#fff')}</span>`:''}</div>`;}).join('')}</div>
    <div class="row" style="gap:10px">${[0,1,2].map(i=>`<i style="width:16px;height:16px;border-radius:8px;background:${!err&&i<S.pics?V('ind'):V('g3')}"></i>`).join('')}</div>
    ${err?`<div class="row" style="gap:10px;padding:12px 18px;border-radius:999px;background:var(--cort);border:2px solid var(--cor)">${circ('x',{d:30,bg:'cor',c:'wh',border:false,is:16})}${t('That’s not your picture. Let’s try again!',20,800)}${ic('speaker',22,V('ind'))}</div>`:t('Tap the speaker to hear this again.',15,400,'g5')}
  </div>
  <div class="row">${t('Teacher or parent? Sign in here',15,700,'ind','cursor:pointer" data-go="T1')}<div class="sp"></div>${err?btn('Let’s go!',{icon:'chevR',cls:'disabled'}):btn('Let’s go!',{icon:'chevR',go:'S1a'})}</div></div>`;
}

function homeAdam(panel){
  const tiles=[['star','My results','Your quiz is checked!','amb','ambt','S3a'],['target','Let’s practise!','5 short questions','cor','cort','S4',2],['trophy','My stars','See how you grow','grn','grnt','S5a']];
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--cream)">
  <div class="row" style="gap:14px">${avatar(64,'A')}<div class="col">${t('Hi, Adam!',34,800)}${t('What do you want to do?',17,400,'g5')}</div><div class="sp"></div>${lang()}${ra('Hi Adam! What do you want to do? My results. Let’s practise. My stars.')}${bell(panel?'S1a':'S1n',2)}</div>
  <div class="row" style="gap:20px;padding:22px;border-radius:28px;background:var(--ind)">
    ${circ('play',{d:72,c:'ind',border:false,is:30,f:true,say:'@adam'})}
    <div class="col fill" style="gap:4px">${t('Mr. Ramy sent you a message',24,800,'wh')}${t('Tap to listen · 0:24',16,400,'wh','opacity:.8')}</div>${wave(26,36,'#C9CAF7')}</div>
  <div class="row fill" style="gap:20px;align-items:stretch">${tiles.map(([icn,ti,sub,c,b,go,bd])=>`<div class="card col ctr fill" data-go="${go}" role="button" tabindex="0" style="gap:14px;border-radius:28px"><div style="position:relative">${circ(icn,{d:120,bg:b,c,border:false,is:58,f:icn==='star'})}${bd?`<span class="badge">${bd}</span>`:''}</div>${t(ti,28,800)}${t(sub,16,400,'g5')}${ra(ti+'. '+sub)}</div>`).join('')}</div>
  <div class="row" style="gap:10px;padding:12px 18px;border-radius:999px;background:var(--grnt);align-self:flex-start">${ic('check',18,V('grn'))}${t('Your teacher scans your exams for you',15,700,'grn')}</div>
  ${panel?`<div data-go="S1a" style="position:absolute;inset:0;background:rgba(31,35,40,.35)"></div>
  <div class="card col" style="position:absolute;top:104px;right:32px;width:420px;gap:12px;box-shadow:0 12px 32px rgba(0,0,0,.18)">
    <div class="row">${t('Messages from Mr. Ramy',20,800)}<div class="sp"></div>${circ('x',{d:40,is:18,go:'S1a'})}</div>
    ${[['play','A voice message for you','About your fractions quiz · Today','ind','indt',null,'@adam'],['target','New practice for you','Comparing fractions · 5 questions','cor','cort','S4'],['star','Your quiz is checked!','See your stars · Yesterday','amb','ambt','S3a']].map(([icn,ti,sb,c,b,go,say])=>`<div class="row" ${go?`data-go="${go}"`:''} ${say?`data-say="${say}"`:''} role="button" tabindex="0" style="gap:14px;padding:12px;border-radius:18px;background:${V(b)}">${circ(icn,{d:48,c,border:false,is:22,f:icn!=='target'})}<div class="col fill">${t(ti,17,800)}${t(sb,14,400,'g7')}</div>${ra(ti+'. '+sb)}</div>`).join('')}
  </div>`:''}</div>`;
}

function S1b(){
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--bgs)">
  <div class="row" style="gap:14px">${avatar(56,'L','#FDE0EC','#A3305E')}<div class="col">${t('Good morning, Lina',30,800)}${t('Grade 4B · Maths and Science',15,400,'g5')}</div><div class="sp"></div>${lang()}${ra('Good morning Lina. Your fractions quiz results are ready. Upload your science test by Thursday.')}${bell(null,3)}</div>
  <div class="row fill" style="gap:20px;align-items:stretch">
    <div class="col fill" style="gap:16px">
      <div class="card col" style="gap:10px">${t('To do today',20,800)}
      ${[['star','Fractions quiz','Results are ready','amb','ambt','View results','S3b'],['upload','Science test','Upload your paper by Thursday','teal','tealt','Upload','S2']].map(([icn,ti,sb,c,b,bt,go])=>`<div class="row" style="gap:14px;padding:12px;border-radius:18px;background:${V(b)}">${circ(icn,{d:48,c,border:false,is:22,f:icn==='star'})}<div class="col fill">${t(ti,18,800)}${t(sb,14,400,'g7')}</div>${btn(bt,{bg:c,size:15,h:44,px:18,go})}</div>`).join('')}</div>
      <div class="row fill" style="gap:14px;align-items:stretch">${[['upload','Upload exam','teal','tealt','S2'],['star','My results','amb','ambt','S3b'],['target','Practice · 1 new','cor','cort','S4'],['chart','My progress','grn','grnt','S5']].map(([icn,ti,c,b,go])=>`<div class="card col ctr fill" data-go="${go}" role="button" tabindex="0" style="gap:10px;padding:16px;border-radius:22px">${circ(icn,{d:68,bg:b,c,border:false,is:32,f:icn==='star'})}${t(ti,17,800,'g9','text-align:center')}</div>`).join('')}</div>
    </div>
    <div class="col" style="width:330px;gap:16px">
      <div class="card col" style="gap:10px;padding:18px">${t('Messages',18,800)}${[['play','Voice note from Mr. Ramy','Fractions quiz · 0:31','ind','indt'],['target','New practice: comparing fractions','5 questions','cor','cort'],['star','Fractions quiz checked','18 / 25','amb','ambt']].map(([icn,ti,sb,c,b],i)=>`<div class="row" ${['data-say="@lina"','data-go="S4"','data-go="S3b"'][i]} role="button" tabindex="0" style="gap:10px;padding:4px;border-radius:12px">${circ(icn,{d:36,bg:b,c,border:false,is:16,f:icn!=='target'})}<div class="col fill">${t(ti,14,700)}${t(sb,12.5,400,'g5')}</div></div>`).join('')}</div>
      <div class="card col fill" style="gap:10px;padding:18px"><div class="row">${t('My topics',18,800)}<div class="sp"></div>${t('See all',14,700,'ind','cursor:pointer" data-go="S5')}</div>
      ${[['Multiplication',.9,'grn'],['Word problems',.7,'amb'],['Fractions',.45,'cor']].map(([n,v,c])=>`<div class="col" style="gap:6px"><div class="row">${t(n,14,700)}<div class="sp"></div>${t(Math.round(v*100)+'%',14,700,c)}</div><div style="height:10px;border-radius:5px;background:var(--g1)"><div style="height:10px;border-radius:5px;width:${v*100}%;background:${V(c)}"></div></div></div>`).join('')}</div>
    </div>
  </div></div>`;
}

const header=(back,title,right='')=>`<div class="row" style="gap:16px">${circ('arrowL',{d:52,go:back})}${t(title,28,800)}<div class="sp"></div>${right}</div>`;

function S2(){
  const np=S.pages??1;
  const lines=Array.from({length:9},(_,i)=>`<i style="position:absolute;left:180px;top:${110+i*36}px;width:${i%3===2?150:260}px;height:8px;border-radius:4px;background:var(--g3)"></i>`).join('');
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--bgs)">
  ${header('S1b','Upload my exam',chip('Science test · English',{bg:'tealt',c:'teal',icon:'file',size:14})+ra('Put your paper inside the green corners and hold still.'))}
  <div class="row fill" style="gap:20px;align-items:stretch">
    <div id="cam" style="position:relative;width:620px;border-radius:24px;background:#23272E;overflow:hidden">
      <div style="position:absolute;left:140px;top:70px;width:340px;height:400px;border-radius:6px;background:#ECEDEF;transform:rotate(-2deg)"></div>${lines}
      <svg width="420" height="450" viewBox="0 0 420 450" style="position:absolute;left:100px;top:40px" fill="none"><path d="M4 64V4h60M356 4h60v60M416 386v60h-60M64 446H4v-60" stroke="#3DDC97" stroke-width="8" stroke-linecap="round"/></svg>
      <div class="row" style="position:absolute;top:16px;left:50%;transform:translateX(-50%);gap:10px;padding:12px 18px;border-radius:999px;background:#fff">${ic('check',20,V('grn'))}${t(np>=3?'All 3 pages are clear!':'Page found! Hold still…',18,800)}${ic('speaker',20,V('ind'))}</div>
    </div>
    <div class="col fill" style="gap:12px">${t(np>=3?'Your pages · all ready':'Your pages · '+(np+1)+' of 3',20,800)}
      ${[1,2,3].map(i=>['Page '+i,i<=np?'Clear and complete':i===np+1?'Taking now…':'Not yet',i<=np?'ok':i===np+1?'now':'todo']).map(([p,s,k])=>`<div class="row" style="gap:14px;padding:10px;border-radius:18px;background:${k==='now'?V('tealt'):'#fff'};border:1.5px solid ${k==='now'?V('teal'):V('g2')}"><div style="width:46px;height:60px;border-radius:6px;background:${k==='todo'?'#fff':V('g2')};${k==='todo'?'border:1.5px dashed var(--g3)':''}"></div><div class="col fill" style="gap:4px">${t(p,17,800)}${chip(s,{bg:k==='ok'?'grnt':k==='now'?'wh':'g1',c:k==='ok'?'grn':k==='now'?'teal':'g5',icon:k==='ok'?'check':null,size:12})}</div>${k==='ok'?circ('refresh',{d:40,is:18}):''}</div>`).join('')}
      <div class="row" style="gap:10px;padding:14px;border-radius:18px;background:var(--ambt)">${ic('sun',20,V('amb'))}${t('Tip: lay the paper flat near a window.',14,400,'g7')}</div>
    </div>
  </div>
  <div class="row"><div data-act="retake">${btn('Retake',{bg:'wh',c:'g9',border:'g3',icon:'refresh',size:16,h:52})}</div><div class="sp"></div>
    <div data-act="capture" class="shutter" role="button" tabindex="0" aria-label="Take photo" style="width:84px;height:84px;border-radius:42px;border:6px solid var(--teal);background:#fff;display:flex;align-items:center;justify-content:center"><i style="width:58px;height:58px;border-radius:29px;background:var(--teal)"></i></div>
    <div class="sp"></div><div class="col end" style="gap:4px">${np>=3?btn('Send to teacher',{icon:'send',size:16,h:52,go:'S2b',cls:'pulse'}):btn('Send to teacher',{icon:'send',size:16,h:52,cls:'disabled'})}${t(np>=3?'All pages are clear':'Unlocks when all 3 pages are clear',13,400,np>=3?'grn':'g5')}</div></div></div>`;
}

function S2b(){
  const steps=[['upload','Uploaded','done'],['eye','Teacher checks<br>your writing','now'],['star','Teacher checks<br>your marks','todo'],['sun','Results<br>ready','todo']];
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--bgs)"><div class="col ctr fill" style="gap:18px">
  ${circ('check',{d:120,bg:'tealt',c:'teal',border:false,is:64})}
  <div class="row" style="gap:10px">${t('Sent to Mr. Ramy!',38,800)}${ra('Sent to Mr. Ramy! He is checking your writing now. We will tell you when your results are ready.')}</div>
  ${t('Science test · 3 pages · Today 10:42',18,400,'g5')}
  <div class="card row" style="padding:24px">${steps.map(([icn,l,k],i)=>`${i?`<i style="width:70px;height:4px;border-radius:2px;background:${k==='todo'?V('g2'):V('teal')}"></i>`:''}<div class="col ctr" style="width:130px;gap:8px">${circ(k==='done'?'check':icn,{d:56,bg:k==='todo'?'g1':k==='now'?'wh':'teal',c:k==='done'?'wh':k==='now'?'teal':'g5',border:k==='now',is:24})}<span style="text-align:center;font-size:14px;font-weight:${k==='todo'?700:800};color:${V(k==='todo'?'g5':'g9')}">${l}</span></div>`).join('')}</div>
  ${t('We’ll send you a message when your results are ready.',17,400,'g7')}
  <div class="row" style="gap:14px">${btn('Back home',{icon:'home',go:'S1b'})}${btn('Upload another',{bg:'wh',c:'g9',border:'g3',icon:'upload',go:'S2'})}</div></div></div>`;
}

function S3a(){
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--cream)">
  ${header('S1a','Fractions quiz',chip('Checked by Mr. Ramy',{bg:'grnt',c:'grn',icon:'check',size:14})+ra('Great effort! You got four stars. You did great at adding fractions. Let’s practise which fraction is bigger.'))}
  <div class="row fill" style="gap:20px;align-items:stretch">
    <div class="col" style="width:330px;gap:16px">
      <div class="card col ctr" style="gap:10px;padding:24px;border-radius:28px"><div class="row" style="gap:6px">${[0,1,2,3,4].map(i=>ic('star',44,i<4?'#F5B301':V('g3'),true)).join('')}</div>${t('Great effort!',32,800)}${btn('Listen',{bg:'indt',c:'ind',icon:'speaker',size:16,h:48,say:'Great effort! You got four stars.'})}</div>
      <div class="col fill" style="gap:12px;padding:20px;border-radius:28px;background:var(--ind)"><div class="row" style="gap:14px">${circ('play',{d:60,c:'ind',border:false,is:26,f:true,say:'@adam'})}<div class="col">${t('Mr. Ramy says…',20,800,'wh')}${t('0:24',14,400,'wh','opacity:.8')}</div></div>${wave(30,30,'#C9CAF7')}</div>
    </div>
    <div class="col fill" style="gap:16px">
      <div class="card col" style="gap:10px"><div class="row" style="gap:10px">${circ('check',{d:36,bg:'grnt',c:'grn',border:false,is:18})}${t('You did great at',20,800)}</div><div class="row" style="gap:10px;padding:12px;border-radius:16px;background:var(--grnt)">${t('Adding fractions like 1/4 + 2/4',17,700,'g9','flex:1')}${ra('You did great at adding fractions like one quarter plus two quarters.')}</div></div>
      <div class="card col" style="gap:10px"><div class="row" style="gap:10px">${circ('target',{d:36,bg:'cort',c:'cor',border:false,is:18})}${t('Let’s practise together',20,800)}</div><div class="row" style="gap:10px;padding:12px;border-radius:16px;background:var(--cort)">${t('Which fraction is bigger? Like 3/4 and 2/3.',17,700,'g9','flex:1')}${ra('Let’s practise: which fraction is bigger? Like three quarters and two thirds.')}</div>${btn('Practise now · 5 questions',{bg:'cor',icon:'target',go:'S4'})}</div>
      <div class="card col fill" style="gap:10px">${t('My answers',18,800)}<div class="row" style="gap:12px">${[['Q1',1],['Q2',1],['Q3',0]].map(([q,ok])=>`<div class="col ctr fill" style="gap:8px;padding:10px;border-radius:16px;background:${V(ok?'grnt':'cort')}">${t(q,16,800)}${circ(ok?'check':'eye',{d:40,c:ok?'grn':'cor',border:false,is:20})}${t(ok?'Right!':'Let’s look',14,700,ok?'grn':'cor')}</div>`).join('')}</div></div>
    </div>
  </div></div>`;
}

function S3b(){
  const q=(n,ti,m,k,open)=>`<div class="row" style="gap:12px;padding:10px 14px;border-radius:14px;background:${k==='ok'?'#fff':k==='slip'?V('ambt'):V('cort')};${k==='ok'?'border:1.5px solid var(--g2)':''}">${t(n,15,800,'g9','width:32px')}${t(ti,15,700,'g9','flex:1')}${t(m,16,800,k==='ok'?'grn':k==='slip'?'amb':'cor')}${ic(open?'chevD':'chevR',18,V('g5'))}</div>`;
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--bgs)">
  ${header('S1b','Fractions quiz',chip('English',{size:13})+chip('Checked by Mr. Ramy',{bg:'grnt',c:'grn',icon:'check',size:13})+ra('You got 18 out of 25, three more than your last quiz. Needs practice: comparing fractions.'))}
  <div class="row fill" style="gap:18px;align-items:stretch">
    <div class="col" style="width:290px;gap:14px">
      <div class="card col" style="gap:8px;padding:22px"><div class="row end" style="gap:6px">${t('18',56,800)}${t('/ 25',22,700,'g5')}</div><div style="height:12px;border-radius:6px;background:var(--g1)"><div style="width:72%;height:12px;border-radius:6px;background:var(--amb)"></div></div><div class="row" style="gap:6px">${ic('trendUp',18,V('grn'))}${t('3 more than your last quiz',14,700,'grn')}</div></div>
      <div class="col" style="gap:10px;padding:18px;border-radius:24px;background:var(--cort)">${t('Needs practice',14,800,'cor')}${t('Comparing fractions',20,800)}${t('Mr. Ramy confirmed this after two practice tests.',14,400,'g7')}${btn('Practise · 5 questions',{bg:'cor',icon:'target',size:15,h:46,go:'S4'})}</div>
      <div class="row" style="gap:12px;padding:14px;border-radius:20px;background:var(--indt)">${circ('play',{d:44,bg:'ind',c:'wh',border:false,is:18,f:true,say:'@lina'})}<div class="col" style="gap:4px">${t('Mr. Ramy · 0:31',15,800)}${wave(18,14,'ind')}</div></div>
    </div>
    <div class="card col fill" style="gap:10px;padding:18px">
      <div class="row">${t('My answers',20,800)}<div class="sp"></div>${t('My progress →',14,700,'ind','cursor:pointer" data-go="S5')}</div>
      ${q('Q1','Add 1/4 + 2/4','2 / 2','ok')}${q('Q2','Shade 3/8 of the shape','2 / 2','ok')}${q('Q3','Which is bigger: 3/4 or 2/3?','0 / 2','open',1)}
      <div class="row" style="gap:12px;padding:14px;border-radius:14px;border:2px solid var(--cort)"><div style="width:150px;height:56px;border-radius:8px;background:var(--g1);display:flex;align-items:center;padding-left:14px;flex:none">${t('2/3 is bigger',18,700,'g7')}</div>${t('You compared the bottom numbers. A bigger bottom number means smaller pieces, so 3/4 is bigger.',15,400,'g9','flex:1;line-height:1.4')}${ra('You compared the bottom numbers. A bigger bottom number means smaller pieces, so three quarters is bigger.')}</div>
      ${q('Q5','Pizza word problem','1 / 3','slip')}${t('Your method was right: you lost 2 marks for a small subtraction slip. Tip: read “remaining” as “left over”.',14,400,'g7','line-height:1.4')}${q('Q6','Order 1/2, 1/3, 1/6','2 / 2','ok')}
    </div>
  </div></div>`;
}

const progTop=(step)=>`<div class="row" style="gap:16px">${circ('x',{d:52,go:S.who==='lina'?'S1b':'S1a'})}<div class="fill" style="height:16px;border-radius:8px;background:var(--g2)"><div style="width:${step*20}%;height:16px;border-radius:8px;background:var(--cor)"></div></div>${t(step+' of 5',18,800,'g5')}${ra('Question '+step+' of 5')}</div>`;

function S4(){
  const hl=S.hl;
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--cream)">
  ${progTop(2)}
  <div class="card col ctr" style="gap:18px;padding:26px;border-radius:28px">
    ${chip('Let’s practise · Comparing fractions',{bg:'cort',c:'cor',size:14})}
    <div class="row" style="gap:10px">${t('Which fraction is',34,800)}<span id="hlword" style="font-size:34px;font-weight:800;padding:2px 8px;border-radius:10px;background:${hl?V('yel'):'transparent'}">bigger?</span></div>
    <div class="row" style="gap:28px">${[['3/4',4,3],['2/3',3,2]].map(([f,n,k])=>{const sel=(S.opt||'3/4')===f;return `<div class="col ctr" data-act="opt" data-v="${f}" role="button" tabindex="0" style="cursor:pointer;gap:12px;padding:18px;border-radius:24px;background:${sel?V('cort'):V('cream')};border:${sel?3:1.5}px solid ${sel?V('cor'):V('g3')}">${t(f,40,800)}${fracBar(n,k)}${sel?chip('You chose this',{bg:'wh',c:'cor',icon:'hand',size:12}):'<span style="height:27px"></span>'}</div>`;}).join('')}</div>
    <div class="row" style="gap:20px">${btn('Listen again',{bg:'indt',c:'ind',icon:'speaker',size:16,h:46,say:'Which fraction is bigger? Three quarters, or two thirds?'})}<div class="row" style="gap:10px" data-hl>${toggle(hl)}${t('Highlight words',15,700,'g7')}</div></div>
  </div>
  <div class="row fill" style="gap:22px;padding:20px;border-radius:28px;background:var(--indt)">
    <div class="circ mic ${S.mic==='listening'?'listening':''}" data-act="mic" role="button" tabindex="0" aria-label="Speak your answer" style="width:96px;height:96px;background:${S.mic==='listening'?V('cor'):V('ind')};border:none">${ic('mic',42,'#fff')}</div>
    <div class="col fill" style="gap:10px">${S.mic==='heard'?`<div class="row pop" style="gap:10px;padding:12px 16px;border-radius:18px;background:#fff;align-self:flex-start">${ic('mic',20,V('g5'))}${t('You said: “'+((S.opt||'3/4')==='3/4'?'three quarters':'two thirds')+'”',22,800)}${ra('You said: '+((S.opt||'3/4')==='3/4'?'three quarters':'two thirds'))}</div>
    <div class="row" style="gap:12px"><div data-act="micyes">${btn('Yes, that’s right',{icon:'check'})}</div><div data-act="mic">${btn('Say it again',{bg:'wh',c:'g9',border:'g3',icon:'refresh'})}</div></div>`:S.mic==='listening'?`<div class="row" style="gap:14px">${t('Listening…',24,800,'cor')}<span class="wave live">${wave(22,30,'cor').replace(/^<div class="wave">|<\/div>$/g,'')}</span></div>${t('Say your answer out loud',16,400,'g7')}`:`${t('Tap the microphone and say your answer',22,800)}${t('Or tap a card above. Mr. Ramy checks anything the app is not sure about.',15,400,'g7')}`}</div></div>
  </div></div>`;
}

function S4b(){
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--cream)">
  ${progTop(3)}
  <div class="card col fill" style="gap:18px;padding:26px;border-radius:28px;align-items:center">
    ${chip('Find the mistake',{bg:'cort',c:'cor',icon:'search',size:14})}
    <div class="row" style="gap:10px">${t('Sam worked this out. Which step is wrong?',28,800)}${ra('Sam worked this out. Which step is wrong?')}</div>
    <div class="col" style="gap:12px;align-self:stretch">${[['1','Look at 3/4 and 2/3.'],['2','The bottom number 4 is bigger than 3.'],['3','So 2/3 is the bigger fraction.']].map(([n,s])=>{const sel=S.step===n;return `<div class="row" data-step="${n}" role="button" tabindex="0" style="gap:16px;padding:18px;border-radius:20px;background:${sel?V('cort'):V('cream')};border:${sel?3:1.5}px solid ${sel?V('cor'):V('g2')};cursor:pointer">${circ('check',{d:44,bg:sel?'cor':'wh',c:sel?'wh':'g3',border:!sel,is:20})}${t('Step '+n,18,800,'g5')}${t(s,22,800,'g9','flex:1')}${ra('Step '+n+'. '+s)}</div>`;}).join('')}</div>
    <div class="row" style="gap:10px;padding:10px 16px;border-radius:999px;background:var(--ambt)">${ic('eye',18,V('amb'))}${t('Hint: is a bigger bottom number a bigger piece?',15,700,'g7')}</div>
  </div>
  <div class="row">${btn('Listen again',{bg:'indt',c:'ind',icon:'speaker',size:16,h:48,say:'Sam worked this out. Which step is wrong?'})}<div class="sp"></div><div data-act="checkstep">${btn('Check my answer',{bg:'cor',icon:'check'})}</div></div></div>`;
}

function S4c(){
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--cream)"><div class="col ctr fill" style="gap:18px">
  ${circ('trophy',{d:140,bg:'ambt',c:'amb',border:false,is:72})}
  <div class="row" style="gap:10px">${t('You finished!',44,800)}${ra('You finished! 4 out of 5 right. You are getting better at comparing fractions!')}</div>
  <div class="row" style="gap:8px">${[0,1,2,3,4].map(i=>ic('star',48,i<4?'#F5B301':V('g3'),true)).join('')}</div>
  ${t('4 out of 5 right. You are getting better at comparing fractions!',20,400,'g7','text-align:center;max-width:560px')}
  <div class="row" style="gap:10px;padding:12px 18px;border-radius:999px;background:var(--grnt)">${ic('check',18,V('grn'))}${t('Mr. Ramy will see how you did',16,700,'grn')}</div>
  ${btn('Back home',{icon:'home',go:S.who==='lina'?'S1b':'S1a'})}</div></div>`;
}

function S5(){
  const ex=[['Sep 5',56],['Sep 12',60],['Sep 24',64],['Oct 1',60],['Oct 8',72],['Oct 22',80]];
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--bgs)">
  ${header('S1b','My progress',chip('Maths · Term 1',{size:14})+ra('Your last six exams are going up! Multiplication is strong. Word problems are improving. Fractions: keep practising.'))}
  <div class="row fill" style="gap:18px;align-items:stretch">
    <div class="card col fill" style="gap:14px;padding:22px"><div class="row">${t('My last 6 exams',20,800)}<div class="sp"></div>${chip('Going up!',{bg:'grnt',c:'grn',icon:'trendUp'})}</div>
      <div class="row fill" style="gap:22px;align-items:flex-end;justify-content:center">${ex.map(([d,v],i)=>`<div class="col ctr" style="gap:6px">${t(v+'%',13,700,'g7')}<i style="display:block;width:54px;height:${v*3.1}px;border-radius:10px 10px 0 0;background:${i===5?V('grn'):'#BFE3CF'}"></i>${t(d,13,400,'g5')}</div>`).join('')}</div></div>
    <div class="card col" style="width:330px;gap:12px;padding:22px">${t('Topics',20,800)}
      ${[['Multiplication','Strong','grn','grnt',5],['Word problems','Improving','amb','ambt',3],['Fractions','Practising','cor','cort',2]].map(([n,l,c,b,k])=>`<div class="col" style="gap:8px;padding:14px;border-radius:16px;background:${V(b)}"><div class="row">${t(n,16,800)}<div class="sp"></div>${t(l,13,700,c)}</div><div class="row" style="gap:6px">${[0,1,2,3,4].map(i=>`<i style="width:18px;height:18px;border-radius:9px;background:${i<k?V(c):'#fff'}"></i>`).join('')}</div></div>`).join('')}
      <div class="sp"></div>${btn('Practise fractions',{bg:'cor',icon:'target',size:15,h:46,go:'S4'})}</div>
  </div></div>`;
}

// ---------- TEACHER ----------
function sidebar(active){
  const items=[['home','Dashboard','T1'],['file','Exams','T1'],['users','Students','T5'],['flag','Red flags','T4','3'],['settings','Settings','T1']];
  return `<aside class="col" style="width:236px;padding:18px;gap:4px;background:#fff;border-right:1px solid var(--g2);flex:none">
  <div class="row" style="gap:10px;padding:6px 0">${LOGO(40)}<div class="col">${t('NAGAHNY',16,800,'g9','font-family:"Baloo 2",Inter;letter-spacing:.5px')}${t('Assessment companion',11,400,'g5')}</div></div>
  <div class="row" style="gap:8px;padding:10px 12px;border-radius:10px;border:1px solid var(--g2);margin-bottom:10px">${t('Grade 2B · Maths',13,600)}<div class="sp"></div>${ic('chevD',14,V('g5'))}</div>
  ${items.map(([icn,l,go,b])=>{const a=l===active;return `<div class="row" data-go="${go}" role="button" tabindex="0" style="gap:10px;padding:9px 12px;border-radius:10px;background:${a?V('indt'):'transparent'}">${ic(icn,18,V(a?'ind':'g7'))}${t(l,14,a?600:400,a?'ind':'g7')}${b?`<div class="sp"></div>${chip(b,{bg:'redt',c:'red',size:11})}`:''}</div>`;}).join('')}
  <div class="sp"></div>
  ${active==='Dashboard'?`<div class="col" style="gap:6px;padding:12px;border-radius:12px;background:var(--bgt);border:1px solid var(--g2)"><div class="row">${t('Trial mode',13,700)}<div class="sp"></div>${toggle(true,true)}</div>${t('You grade too, then compare.<br>Agreement so far: 92%<br>Lowest: word problems 78%',11.5,400,'g7','line-height:1.45')}</div>`:''}
  <div class="row" style="gap:8px;padding:8px 12px">${ic('keyboard',16,V('g5'))}${t('Shortcuts  ?',12.5,400,'g5')}</div>
  <div class="row" style="gap:8px;padding:4px 12px">${ic('help',16,V('g5'))}${t('Help &amp; guides',12.5,400,'g5')}</div><div class="row" data-go="S0" role="button" tabindex="0" style="gap:8px;padding:8px 12px">${ic('arrowL',16,V('g5'))}${t('Log out',12.5,400,'g5')}</div></aside>`;
}
function stepper(active){return `<div class="row" style="gap:6px">${['Scan','Verify text','Grade','Flags','Release'].map((s,i)=>{const done=i<active,cur=i===active;return `${i?'<i style="width:12px;height:2px;background:var(--g3)"></i>':''}<span class="row" style="gap:6px;padding:5px 10px;border-radius:999px;background:${cur?V('ind'):done?V('grnt'):V('g1')}">${done?ic('check',12,V('grn')):t(String(i+1),11,700,cur?'wh':'g5')}${t(s,12,600,cur?'wh':done?'grn':'g5')}</span>`;}).join('')}</div>`;}
function topbar(crumb,title,right,step,back='T1'){return `<div class="row" style="gap:14px;padding:14px 24px;background:#fff;border-bottom:1px solid var(--g2)">${circ('arrowL',{d:36,is:16,go:back})}${LOGO(34)}<div class="col">${t(crumb,12,400,'g5')}${t(title,18,700)}</div>${step!==undefined?`<div class="sp"></div>${stepper(step)}`:''}<div class="sp"></div>${right}</div>`;}
const tcard=(inner,style='')=>`<div class="card col" style="gap:12px;${style}">${inner}</div>`;

function T1(){
  const queues=[['eye','1 · Verify text','12 papers',st('check')+st('fine'),'Start verifying','T3','~10 min'],['check','2 · Confirm grades','8 papers',chip('3 marks lowered by AI',{bg:'ambt',c:'amb',size:12}),'Review grades','T4','~8 min'],['flag','3 · Proposed red flags','3 students',chip('After 2 failed retests',{bg:'redt',c:'red',size:12}),'Review flags','T4','~5 min']];
  const mini=n=>`<div class="row" style="gap:4px">${['Scan','Verify','Grade','Flags','Release'].map((l,i)=>`<span style="padding:3px 7px;border-radius:999px;font-size:10.5px;font-weight:600;background:${i<n?V('grnt'):i===n?V('indt'):V('g1')};color:${i<n?V('grn'):i===n?V('ind'):V('g5')}">${l}</span>`).join('')}</div>`;
  const rows=[['Fractions quiz · English','8 Oct','25',1,'T3'],['Addition with carrying · English','1 Oct','24',2,'T4'],['Word problems · English','24 Sep','25',5],['Rechnen bis 100 · German','17 Sep','23',5,'T3de']];
  return `<div class="scr tch row" style="width:1440px;height:900px;flex-direction:row;align-items:stretch">${sidebar('Dashboard')}
  <div class="col fill" style="gap:20px;padding:28px">
    <div class="row" style="gap:12px"><div class="col" style="gap:4px">${t('Good morning, Mr. Ramy',26,700)}${t('3 things need you today · about 25 minutes',14,400,'g5')}</div><div class="sp"></div>
      <div class="row" style="gap:8px;width:220px;padding:9px 12px;border-radius:10px;background:#fff;border:1px solid var(--g2)">${ic('search',16,V('g5'))}${t('Search students…',13,400,'g5')}</div>${circ('bell',{d:36,is:16})}${tbtn('Upload from students',{kind:'secondary',icon:'upload'})}${tbtn('Scan a class batch',{icon:'scan',go:'T2'})}</div>
    <div class="row" style="gap:16px;align-items:stretch">${queues.map(([icn,ti,n,chips,cta,go,tm])=>`<div class="card col fill" data-go="${go}" role="button" tabindex="0" style="gap:10px"><div class="row" style="gap:10px">${circ(icn,{d:34,bg:'indt',c:'ind',border:false,is:16})}${t(ti,14,600,'g7')}<div class="sp"></div>${t(tm,12,400,'g5')}</div>${t(n,30,700)}<div class="row" style="gap:6px">${chips}</div><div class="row" style="gap:4px">${t(cta,14,600,'ind')}${ic('chevR',16,V('ind'))}</div></div>`).join('')}</div>
    <div class="row fill" style="gap:16px;align-items:stretch">
      <div class="card col fill" style="padding:0;gap:0;overflow:hidden"><div class="row" style="padding:14px 18px">${t('Exams in progress',16,700)}<div class="sp"></div>${t('Where each exam is in the workflow',12,400,'g5')}</div>
        <table style="width:100%;font-size:13.5px"><tr style="background:var(--bgt);color:var(--g5);font-size:11.5px;font-weight:600;text-align:left"><th style="padding:9px 18px">Exam</th><th>Date</th><th>Papers</th><th>Progress</th></tr>${rows.map(([e,d,p,n,go])=>`<tr ${go?`data-go="${go}"`:''} style="border-top:1px solid var(--g2)"><td style="padding:12px 18px;font-weight:600">${e}</td><td>${d}</td><td>${p}</td><td>${mini(n)}</td></tr>`).join('')}</table></div>
      <div class="card col" style="width:400px;gap:12px"><div class="row" style="gap:8px">${ic('sparkle',16,V('ind'))}${t('Recurring mistakes this week',15,700)}</div>
        ${[['Comparing fractions',9],['Forgetting to carry',6],['Word problems',4,1]].map(([n,k,tag])=>`<div class="col" style="gap:6px"><div class="row" style="gap:8px">${t(n,13.5,600)}${tag?st('read'):''}<div class="sp"></div>${t(k+' / 25',12.5,400,'g5')}</div><div style="height:8px;border-radius:4px;background:var(--g1)"><div style="height:8px;border-radius:4px;width:${k*4}%;background:${k>=8?V('amb'):V('ind')}"></div></div></div>`).join('')}
        ${t('9 students made the same mistake: reteach to the class, and send a mini-test to the group.',12.5,400,'g7','line-height:1.45')}
        <div class="row" style="gap:8px">${tbtn('Send group mini-test',{kind:'soft',icon:'sparkle'})}${tbtn('See students',{kind:'secondary',go:'T5'})}</div></div>
    </div></div></div>`;
}

function T2(){
  const thumbs=[['Adam','1/2',0],['Adam','2/2',0],['Sara','1/2',0],['Sara','2/2',0],['Omar','1/2',1],['?','page 6',1],['Emma','1/2',0],['Emma','2/2',0],['Leo','1/2',0],['Leo','2/2',0],['Mia','1/2',0],['Mia','2/2',0]];
  const fix=(S.omar?0:1)+(S.unk?0:1);
  const tr=(s,p,status,warn)=>`<tr style="border-top:1px solid var(--g2);background:${warn?'#FFFBF2':'#fff'}"><td style="padding:12px 18px;font-weight:600;width:200px">${s}</td><td style="width:90px">${p}</td><td><div class="row" style="gap:8px">${status}</div></td></tr>`;
  return `<div class="scr tch" style="width:1440px;height:900px">${topbar('Fractions quiz · English · Grade 2B','Scan a class batch',tbtn('Send '+(S.unk?25:24)+' to verification',{icon:'chevR',go:'T3'}),0)}
  <div class="row fill" style="gap:18px;padding:20px;align-items:stretch">
    ${tcard(`<div class="row">${t('Scanned stack',15,700)}<div class="sp"></div>${chip('52 pages · school scanner',{bg:'tealt',c:'teal',icon:'scan',size:12})}</div>
      <div class="row" style="flex-wrap:wrap;gap:10px">${thumbs.map(([n,p,w])=>`<div class="col ctr" style="gap:4px;padding:6px;border-radius:8px;background:${w?V('ambt'):V('bgt')};border:1px solid ${w?V('amb'):V('g2')}"><div style="width:84px;height:104px;border-radius:4px;background:#fff;padding:14px 10px;display:flex;flex-direction:column;gap:11px">${[62,40,62,40,62].map(x=>`<i style="display:block;width:${x}px;height:5px;border-radius:2px;background:var(--g2)"></i>`).join('')}</div>${t(n+' · '+p,11,600,w?'amb':'g7')}</div>`).join('')}</div>${t('Showing 12 of 52 pages',12,400,'g5')}`,'width:470px')}
    <div class="card col fill" style="padding:0;gap:0;overflow:hidden">
      <div class="col" style="gap:10px;padding:16px 18px"><div class="row" style="gap:10px">${t('Matched to students',15,700)}<div class="sp"></div>${chip((S.unk?25:24)+' of 25 matched',{bg:'grnt',c:'grn',icon:'check',size:12})}${fix?chip(fix+' to fix',{bg:'ambt',c:'amb',icon:'alert',size:12}):chip('All pages matched',{bg:'grnt',c:'grn',icon:'check',size:12})}</div><div style="height:8px;border-radius:4px;background:var(--g1)"><div style="transition:width .5s;width:${100-fix*4}%;height:8px;border-radius:4px;background:var(--grn)"></div></div></div>
      <table style="width:100%;font-size:13.5px"><tr style="background:var(--bgt);color:var(--g5);font-size:11.5px;text-align:left"><th style="padding:9px 18px">Student</th><th>Pages</th><th>Status</th></tr>
      ${S.omar?tr('Omar','2 of 2',st('fine')+t(S.omar==='scanning'?'Scanning page 2…':'Page 2 rescanned',12.5,400,'g5')):tr('Omar','1 of 2',chip('Page 2 missing',{bg:'ambt',c:'amb',icon:'alert',size:12})+t('Scan it again or mark as absent',12.5,400,'g7')+'<span data-act="rescan">'+tbtn('Rescan page',{kind:'secondary',size:12.5})+'</span>',1)}
      ${S.unk?tr(S.unk+' (page 6)','1',st('done')+t('Matched by you',12.5,400,'g5')):tr('Unknown (page 6)','1',chip('Name not readable',{bg:'ambt',c:'amb',icon:'alert',size:12})+`<select data-change="unk" style="font:inherit;font-size:12.5px;color:var(--ind);border:1.5px solid var(--ind);border-radius:8px;padding:5px 8px"><option>Choose student…</option><option>Noah</option><option>Sara</option></select>`,1)}
      ${['Adam','Sara','Emma','Leo'].map(n=>tr(n,'2 of 2',st('fine')+(n==='Adam'?t('Name read from the header',12.5,400,'g5'):''))).join('')}</table>
      <div style="padding:12px 18px">${t('+ 18 more students matched',13,600,'ind')}</div></div>
  </div></div>`;
}

function T3(de){
  const D=de?{ans:[['A3','21','check',1,'2?','27'],['A7','35','check',0,'55'],['A5','37','check',0,'37'],['A1','59','fine',0,'59'],['A2','56','fine',0,'56'],['A4','50, 60','done',0,'50, 60']],
    scan:[['A1  34 + 25 =','59'],['A2  7 · 8 =','56'],['A3  Lisa hat 45 Murmeln, gibt 18 ab …','2?'],['A4  Zähle in Zehnern: 30, 40, …','50, 60'],['A5  Ergänze: 63 + __ = 100','37'],['A6  Halbiere 48','24'],['A7  90 – 35 =','55']],
    crumb:'Rechnen bis 100 · German · Grade 2B',title:'Emma · paper 7 of 23',page:'Deutsch · Page 1 / 1',who:'Emma',q:'Is the second digit in A3 a 1 or a 7?',ex:'Emma’s confirmed examples · German style: 1 with an upstroke, 7 crossed',h1:'Her 1s',h7:'Her 7s',conf:'Reading confidence: low · German-style 1 or 7?',leg:'Reads German handwriting: a 1 with an upstroke and a crossed 7 are normal here, never a maths error.',log:9,next:['Back to dashboard','T1']}
   :{ans:[['Q3','17','check',1,'1? / 3','1/3'],['Q7','4/9','check',0,'4/9'],['Q5','5','check',0,'5'],['Q1','3/4','fine',0,'3/4'],['Q2','3/8 shaded','fine',0,'3/8 shaded'],['Q4','4','done',0,'4']],
    scan:[['Q1  1/4 + 2/4 =','3/4'],['Q2  Shade 3/8','▮▮▮'],['Q3  Which is bigger, 3/4 or 2/3?','1? / 3'],['Q4  1/2 of 8 =','4'],['Q5  Pizza: 8 slices, 3 eaten …','5'],['Q6  Order 1/2, 1/3, 1/6','1/6, 1/3, 1/2'],['Q7  7 – 3/4 …','4/9']],
    crumb:'Fractions quiz · English · Grade 2B',title:'Adam · paper 4 of 25',page:'Page 1 / 2',who:'Adam',q:'Is the first digit in Q3 a 1 or a 7?',ex:'Adam’s confirmed examples (from earlier corrections)',h1:'His 1s',h7:'His 7s',conf:'Reading confidence: low · digit shape unusual',leg:'Legibility is kept separate from maths: a messy digit is never marked as a maths error.',log:14,next:['Next: grades','T4']};
  const ans=D.ans, scan=D.scan;
  const C3=S.t3c||(S.t3c=new Set()); const nchk=ans.filter(a=>a[2]==='check'&&!a[3]&&C3.has(a[0])).length; const left=(S.verified?0:1)+2-nchk;
  return `<div class="scr tch" style="width:1440px;height:900px">${topbar(D.crumb,D.title,tbtn('Ask a colleague',{kind:'secondary',icon:'users'})+tbtn('Mark verified',{kind:left?'disabled':'primary',icon:'check',go:left?null:'T4'}),1)}
  <div class="row fill" style="gap:18px;padding:20px;align-items:stretch">
    ${tcard(`<div class="row" style="gap:8px">${t('Original scan',15,700)}<div class="sp"></div>${chip(D.page,{size:12})}${circ('zoom',{d:30,is:14})}</div>
      <div class="fill" style="position:relative;border-radius:8px;background:#FBFBF8;border:1px solid var(--g2)">${scan.map(([q,a],i)=>`<div style="position:absolute;left:18px;top:${20+i*70}px">${t(q,12,400,'g7')}<div style="font:800 20px Nunito;color:var(--ink);margin-left:22px">${a}</div></div>`).join('')}<div style="position:absolute;left:12px;top:158px;width:312px;height:60px;border-radius:6px;border:2px solid var(--amb);background:rgba(217,134,10,.1)"></div></div>
      ${t('Click any answer to jump to it on the scan.',12,400,'g5')}`,'width:380px')}
    <div class="card col fill" style="gap:8px">
      <div class="row" style="gap:8px">${t('Extracted answers',15,700)}<div class="sp"></div><div class="row" style="padding:3px;border-radius:9px;background:var(--bgt);border:1px solid var(--g2)">${[['Check this · '+left,1],['Probably fine · '+(S.approved?0:12),0],['Confirmed · '+(5+(S.approved?12:0)+nchk+(S.verified?1:0)),0]].map(([l,a])=>`<span style="padding:5px 10px;border-radius:7px;font-size:12px;${a?'background:#fff;border:1px solid var(--g2);font-weight:600':'color:var(--g5)'}">${l}</span>`).join('')}</div></div>
      ${ans.map(([q,v,k,sel,crop,fix])=>{const kk=k==='check'?((sel?S.verified:C3.has(q))?'done':'check'):k==='fine'&&S.approved?'done':k;const act=k==='check'&&!sel&&!C3.has(q);return `<div class="col ${act?'t3row':''}" ${act?`data-act="t3conf" data-q="${q}" role="button" tabindex="0" title="Click to confirm (↵)"`:''} style="gap:10px;padding:12px;border-radius:12px;background:${sel&&!S.verified?'#FFFBF2':'#fff'};border:${sel&&!S.verified?'1.5px solid var(--amb)':'1px solid var(--g2)'}">
        <div class="row" style="gap:12px">${t(q,13.5,700,'g9','width:28px')}<div style="width:118px;height:40px;border-radius:6px;background:#FBFBF8;border:1px solid var(--g2);padding:8px 10px;font:800 17px Nunito;color:var(--ink)">${crop}</div>${ic('chevR',14,V('g5'))}<div class="row" style="gap:8px;min-width:120px;padding:8px 10px;border-radius:8px;border:${sel?'2px solid var(--ind)':'1px solid var(--g3)'}">${t(S.verified&&sel?fix:v,14,600)}<div class="sp"></div>${ic('pencil',13,V('g5'))}</div><div class="sp"></div>${st(kk)}</div>
        ${sel&&!S.verified?`<div class="row" style="gap:8px">${chip(D.conf,{bg:'ambt',c:'amb',size:12})}<div class="sp"></div>${tbtn('Set aside',{kind:'secondary',icon:'clock',kbd:'S',size:12.5,cls:'sm'})}${tbtn('Ask a colleague',{kind:'secondary',icon:'users',size:12.5,cls:'sm'})}</div>`:''}</div>`;}).join('')}
      <div class="row" style="gap:14px;padding:0 4px">${[['↵','confirm'],['E','edit'],['S','set aside'],['↓','next']].map(([k,l])=>`<span class="row" style="gap:6px"><span class="kbd" style="border:1px solid var(--g2)">${k}</span>${t(l,11.5,400,'g5')}</span>`).join('')}</div>
    </div>
    ${tcard(`<div class="row" style="gap:8px">${t('Handwriting Fingerprint',15,700)}<div class="sp"></div>${chip(D.who,{bg:'indt',c:'ind',size:12})}</div>
      ${t(D.q,14,600)}
      <div class="col ctr" style="height:108px;border-radius:12px;background:#FFFBF2;border:2px dashed var(--amb)"><span style="font:800 56px Nunito;color:var(--ink)">${S.verified?'1':'1?'}</span></div>
      ${t(D.ex,12,400,'g5')}
      ${[[D.h1,'1'],[D.h7,'7']].map(([l,d])=>`<div class="row" style="gap:6px">${t(l,12.5,400,'g7','width:52px')}${[0,1,2,3].map(()=>`<div class="circ" style="width:52px;height:52px;border-radius:8px;background:#FBFBF8;border:1px solid var(--g2);font:800 26px Nunito;color:var(--ink)">${d}</div>`).join('')}</div>`).join('')}
      <div class="row" style="gap:8px">${tbtn('It’s a 1',{kbd:'1',cls:'fill pick1'})}${tbtn('It’s a 7',{kind:'secondary',kbd:'7',cls:'fill pick1'})}</div>
      ${t(D.leg,12,400,'g7','line-height:1.45')}
      <div class="sp"></div><div class="col" style="gap:4px;padding:12px;border-radius:10px;background:var(--bgt)">${t('Learns only from your confirmed corrections.',12,400,'g7')}${t('Adaptation log · '+(D.log+(S.verified?1:0))+' corrections ›',12,600,'ind')}</div>`,'width:330px')}
  </div>
  <div class="row" style="gap:12px;padding:12px 24px;background:#fff;border-top:1px solid var(--g2)">${ic('eye',16,V(left?'amb':'grn'))}${t(left?left+' answers still need checking · “Mark verified” unlocks at 0':'All answers checked · ready for grading',13.5,400,'g7')}<div class="sp"></div>${(S.approved?tbtn('12 approved · Undo',{kind:'secondary',icon:'check',cls:'undoapprove'}):tbtn('Approve all Probably fine · 12',{kind:'soft',icon:'check'}))}${tbtn(D.next[0],{icon:'chevR',go:D.next[1]})}</div></div>`;
}

function T4(){
  const g=(q,ti,m,k,reason,o={})=>`<div class="col" style="gap:8px;padding:12px;border-radius:12px;background:${o.hl?'#FFFBF2':'#fff'};border:${o.hl?'1.5px solid var(--amb)':'1px solid var(--g2)'}">
    <div class="row" style="gap:10px">${t(q,13.5,700,'g9','width:64px')}${t(ti,13.5,600)}<div class="sp"></div>${st((S.t4c||new Set()).has(q)?'done':k)}${t(m,17,700)}</div>
    <div class="row top" style="gap:8px">${ic('sparkle',14,V('ind'))}${t(reason,12.5,400,'g7','line-height:1.4')}</div>${o.extra||''}${o.tag?`<div>${st('read')}</div>`:''}
    ${(S.t4c||new Set()).has(q)?`<div class="row" style="gap:8px">${chip('Confirmed by you',{bg:'grnt',c:'grn',icon:'check',size:12})}<span data-act="t4undo" data-q="${q}" style="font-size:12.5px;font-weight:600;color:var(--ind);cursor:pointer">Undo</span></div>`:`<div class="row" style="gap:8px">${o.lock&&!S.evidence?tbtn('Confirm (view evidence first)',{kind:'disabled',icon:'lock',size:12.5}):`<span data-act="t4conf" data-q="${q}">`+tbtn('Confirm',{kind:'soft',icon:'check',size:12.5,kbd:'↵'})+'</span>'}${tbtn('Override mark',{kind:'secondary',icon:'pencil',size:12.5,go:o.lock?'T4o':null})}${o.alt?tbtn('Accept alternative method',{kind:'secondary',size:12.5}):''}</div>`}</div>`;
  const ev=`<div class="row" style="gap:12px;padding:10px;border-radius:10px;border:1px solid var(--amb);background:#fff"><div style="width:170px;height:48px;border-radius:6px;background:#FBFBF8;padding:12px 10px;font:800 16px Nunito;color:var(--ink)">2/3 is bigger</div>${t(S.evidence?'Evidence viewed. You can now confirm or override.':'The AI lowered this mark. Look at the answer before confirming.',12,400,S.evidence?'grn':'amb','width:250px;line-height:1.4')}<div class="sp"></div><div data-evidence>${tbtn(S.evidence?'Viewed':'View evidence',{kind:'secondary',icon:S.evidence?'check':'eye',size:12.5})}</div></div>`;
  const spk=`<div class="row" style="gap:10px;padding:10px;border-radius:10px;background:var(--bgt)">${circ('play',{d:32,bg:'ind',c:'wh',border:false,is:14,f:true,say:'@child'})}${wave(20,14,'g3',3)}${t('0:04  ·  Transcript: “three quarters”  ·  speech confidence: low',12.5,400,'g7')}</div>`;
  return `<div class="scr tch" style="width:1440px;height:900px">${topbar('Fractions quiz · English · Grade 2B',S.override?'Adam · 19 / 25 · 1 override':'Adam · AI suggests 18 / 25',tbtn('Message Adam',{kind:'secondary',icon:'msg'})+tbtn('Release results',{icon:'send',go:'T4m'}),2,'T3')}
  <div class="row fill" style="gap:18px;padding:20px;align-items:stretch">
    <div class="card col fill" style="gap:10px;overflow:hidden"><div class="row" style="gap:8px">${t('Questions · sorted by uncertainty',15,700)}<div class="sp"></div>${st('check')}${t('3',12,700,'amb')}${st('fine')}${t('8',12,700,'grn')}</div>
      ${S.override?g('Q3','Compare 3/4 and 2/3','1 / 2','done','Overridden by you (AI suggested 0 / 2): “Shaded both bars correctly but picked the wrong one.”'):g('Q3','Compare 3/4 and 2/3','0 / 2','check','Answered “2/3 is bigger”. Adam seems to compare the bottom numbers only. Grading confidence: medium.',{hl:1,lock:1,extra:ev})}
      ${g('Retest Q2','Spoken answer · Which is bigger?','– / 1','check','Speech was unclear. Listen before confirming; the child confirmed “three quarters”.',{extra:spk})}
      ${g('Q5','Pizza word problem','1 / 3','check','Correct method with a subtraction slip. The word “remaining” may have been misread.',{tag:1,alt:1})}
      ${g('Q2','Shade 3/8 of the shape','2 / 2','fine','Correct shading and answer. Grading confidence: high.')}</div>
    <div class="col" style="width:410px;gap:14px">
      ${tcard(`<div class="row" style="gap:8px">${t('Feedback for Adam',15,700)}<div class="sp"></div>${chip('AI draft',{bg:'indt',c:'ind',icon:'sparkle',size:12})}</div>
        <div class="col" style="gap:6px;padding:12px;border-radius:10px;border:1px solid var(--g3)"><div contenteditable="true" style="font-size:13px;color:var(--g7);line-height:1.5;outline:none">Great work adding fractions! Next, let’s practise comparing fractions with different bottom numbers, like 3/4 and 2/3.</div><div class="row" style="gap:6px" data-go="S3a">${ic('eye',14,V('ind'))}${t('Preview as Adam sees it (Junior mode)',12,600,'ind')}</div></div>
        <div class="row" style="gap:10px;padding:10px;border-radius:10px;background:var(--bgt)">${circ('mic',{d:38,bg:'ind',c:'wh',border:false,is:16})}<div class="col" style="gap:4px">${t('Voice note recorded · 0:24',12.5,600)}${wave(22,14,'ind',3)}</div><div class="sp"></div>${circ('play',{d:30,is:12,say:'@adam'})}</div>`)}
      <div class="card col fill" style="gap:9px;border-color:#F3B8BA">
        <div class="row">${S.flag?chip(S.flag==='c'?'Red flag confirmed':'Flag dismissed',{bg:S.flag==='c'?'redt':'g1',c:S.flag==='c'?'red':'g7',icon:'check',size:12}):st('flag')}<div class="sp"></div>${S.flag?'':chip('Needs your decision',{bg:'redt',c:'red',size:12})}</div>
        ${t('Comparing fractions',18,700)}${t('Wrong in 2 exams and in 2 retry mini-tests. Your threshold: 2 failed retests.',12.5,400,'g7','line-height:1.45')}
        ${[['Q3 · Fractions quiz (this exam)','0 / 2'],['Q7 · Addition quiz · 1 Oct','0 / 2'],['Retry mini-test 1 · 3 Oct','1 / 5'],['Retry mini-test 2 · 6 Oct','2 / 5']].map(([l,m])=>`<div class="row" style="gap:8px;padding:7px 10px;border-radius:8px;background:var(--bgt)">${t(l,12.5)}<div class="sp"></div>${t(m,12.5,600,'g7')}${ic('chevR',13,V('g5'))}</div>`).join('')}
        <input placeholder="Note for Adam and his parents (optional)" style="font:inherit;font-size:12.5px;padding:8px 10px;border-radius:8px;border:1px solid var(--g3)">
        <div class="row" style="gap:8px"><div class="fill" data-flag="c">${tbtn('Confirm flag',{kind:'danger',icon:'flag',cls:'fill'})}</div><div class="fill" data-flag="d">${tbtn('Dismiss',{kind:'secondary'})}</div></div></div>
    </div></div></div>`;
}

function T4m(){
  return `<div class="scr tch col ctr" style="width:1440px;height:900px;background:#9EA3AE">${LOGO(40,'position:absolute;top:24px;left:28px;opacity:.9')}
  <div class="card col" style="width:640px;gap:16px;padding:28px;box-shadow:0 20px 48px rgba(0,0,0,.25)">
    <div class="row">${t('Release results to Adam?',22,700)}<div class="sp"></div>${circ('x',{d:36,is:16,go:'T4'})}</div>
    <div class="col" style="gap:8px;padding:14px;border-radius:12px;background:var(--bgt)">${['11 of 11 questions confirmed by you','1 spoken answer reviewed','Feedback reviewed · voice note attached','Red flag “Comparing fractions” confirmed'].map(l=>`<div class="row" style="gap:8px">${circ('check',{d:22,bg:'grn',c:'wh',border:false,is:12})}${t(l,13.5)}</div>`).join('')}</div>
    <div class="row" style="gap:14px;align-items:stretch">${[['Adam will see (Junior mode)',[['star','4 stars · “Great effort!” · 18 of 25'],['play','Your 0:24 voice note'],['check','“Let’s practise comparing fractions” + mini-test']],'cream'],['His parent will see',[['file','Report: strengths, 1 example mistake'],['star','One home activity (10 min)'],['flag','Confirmed concern, worded gently']],'grnt']].map(([ti,items,bg])=>`<div class="col fill" style="gap:8px;padding:14px;border-radius:12px;background:${V(bg)}">${t(ti,13.5,700)}${items.map(([i,l])=>`<div class="row" style="gap:8px">${ic(i,14,V('g7'))}${t(l,12.5,400,'g7')}</div>`).join('')}</div>`).join('')}</div>
    <div class="row" style="gap:10px">${t('Nothing is visible to Adam until you release.',12.5,400,'g5')}<div class="sp"></div>${tbtn('Back to grades',{kind:'secondary',go:'T4'})}<div data-release>${tbtn('Release to Adam',{icon:'send'})}</div></div>
  </div></div>`;
}

function T5(){
  const ex=[['5 Sep',52],['12 Sep',60],['17 Sep',64],['24 Sep',58],['1 Oct',68],['8 Oct',72]];
  return `<div class="scr tch row" style="width:1440px;height:900px;flex-direction:row;align-items:stretch">${sidebar('Students')}
  <div class="col fill" style="gap:18px;padding:26px">
    <div class="row" style="gap:14px">${avatar(56,'A')}<div class="col">${t('Adam',24,700)}${t('Grade 2B · Junior mode · parent: Mrs. Nour (Arabic)',13,400,'g5')}</div><div class="sp"></div>${tbtn('Message parent',{kind:'secondary',icon:'msg'})}${tbtn('Message Adam',{kind:'secondary',icon:'msg'})}</div>
    <div class="row fill" style="gap:16px;align-items:stretch">
      <div class="card col fill" style="gap:10px">${t('Learning gaps & recurring mistakes',15,700)}
        ${[['Comparing fractions','4 mistakes in 3 exams · 2 failed retests',st('flag')],['Word problems','2 mistakes · “remaining”, “difference”',st('read')],['Carrying in addition','1 mistake · retest passed 5/5',chip('Resolved',{bg:'grnt',c:'grn',icon:'check',size:12})]].map(([n,s,c])=>`<div class="col" style="gap:6px;padding:12px;border-radius:10px;border:1px solid var(--g2)"><div class="row" style="gap:8px">${t(n,14,600)}<div class="sp"></div>${c}</div>${t(s,12.5,400,'g7')}${t('See examples →',12.5,600,'ind','cursor:pointer" data-go="T4')}</div>`).join('')}
        <div class="col" style="gap:6px;padding:12px;border-radius:10px;background:var(--bgt)">${t('Retry mini-test history',13,600)}${[['6 Oct','Comparing fractions','2 / 5','cor'],['3 Oct','Comparing fractions','1 / 5','cor'],['29 Sep','Carrying','5 / 5','grn']].map(([d,n,s,c])=>`<div class="row" style="gap:8px">${t(d,12.5,400,'g5','width:52px')}${t(n,12.5)}<div class="sp"></div>${t(s,12.5,700,c)}</div>`).join('')}</div></div>
      <div class="card col" style="width:380px;gap:12px">${t('Progress over 2 months',15,700)}<div class="row fill" style="gap:16px;align-items:flex-end;justify-content:center">${ex.map(([d,v],i)=>`<div class="col ctr" style="gap:5px">${t(v+'%',11,400,'g7')}<i style="display:block;width:34px;height:${v*3.6}px;border-radius:6px 6px 0 0;background:${i===5?V('ind'):'#C9CAF3'}"></i>${t(d,11,400,'g5')}</div>`).join('')}</div><div class="row" style="gap:6px">${chip('Adding · improving',{bg:'grnt',c:'grn',size:12})}${chip('Fractions · still weak',{bg:'cort',c:'cor',size:12})}</div></div>
      <div class="card col" style="width:330px;gap:12px">${t('Settings for Adam',15,700)}
        ${['Junior mode (Grades 1–2 view)','Read-aloud and voice support','Spoken answers in retests'].map(l=>`<div class="row">${t(l,13,400,'g9','width:230px')}<div class="sp"></div>${toggle(true,true)}</div>`).join('')}
        ${[['Flag after',['2 failed retests','3 failed retests','1 failed retest']],['Give retest after',['3 days','1 day','1 week']],['Parent report language',['Arabic','English','German']]].map(([l,o])=>`<div class="col" style="gap:4px">${t(l,12.5,400,'g5')}<select style="font:inherit;font-size:13px;font-weight:600;padding:8px 10px;border-radius:8px;border:1px solid var(--g3)">${o.map(x=>`<option>${x}</option>`).join('')}</select></div>`).join('')}
        <div class="row" style="gap:8px;padding:10px;border-radius:10px;background:var(--grnt)">${ic('check',14,V('grn'))}${t('Parent consent: voice + handwriting',12,600,'grn')}</div></div>
    </div></div></div>`;
}


function S5a(){
  const st5=(k,s=30)=>`<div class="row" style="gap:4px">${[0,1,2,3,4].map(i=>ic('star',s,i<k?'#F5B301':V('g3'),true)).join('')}</div>`;
  return `<div class="scr kid" style="width:1024px;height:768px;background:var(--cream)">
  ${header('S1a','My stars',chip('Maths · Term 1',{bg:'wh',c:'g7',size:14})+ra('Your stars are going up! Adding: super. Taking away: great. Fractions: growing. Let’s practise fractions.'))}
  <div class="row fill" style="gap:20px;align-items:stretch">
    <div class="card col fill" style="gap:12px;padding:24px"><div class="row">${t('My last 4 quizzes',22,800)}<div class="sp"></div>${chip('Going up!',{bg:'grnt',c:'grn',icon:'trendUp'})}</div>
      ${[['17 Sep','Adding',3],['24 Sep','Taking away',3],['1 Oct','Adding again',4],['8 Oct','Fractions',4]].map(([d,n,k])=>`<div class="row" style="gap:14px;padding:14px;border-radius:18px;background:var(--cream)"><div class="col fill">${t(d,14,400,'g5')}${t(n,19,800)}</div>${st5(k)}</div>`).join('')}</div>
    <div class="card col" style="width:380px;gap:12px;padding:24px">${t('What I can do',22,800)}
      ${[['Adding',5,'Super!','grn','grnt'],['Taking away',4,'Great!','grn','grnt'],['Fractions',2,'Growing','amb','ambt']].map(([n,k,l,c,b])=>`<div class="col" style="gap:8px;padding:16px;border-radius:18px;background:${V(b)}" data-say="${n}: ${l}" role="button" tabindex="0"><div class="row">${t(n,19,800)}<div class="sp"></div>${t(l,15,800,c)}</div>${st5(k,28)}</div>`).join('')}
      <div class="sp"></div>${btn('Practise fractions',{bg:'cor',icon:'target',go:'S4',cls:'fill'})}</div>
  </div>
  <div class="row" style="gap:10px;padding:12px 18px;border-radius:999px;background:var(--grnt);align-self:flex-start">${ic('check',18,V('grn'))}${t('Stars come from quizzes Mr. Ramy checked',15,700,'grn')}</div></div>`;
}

function T4o(){
  const base=T4();
  const seg=(n)=>`<div data-mark="${n}" role="button" tabindex="0" class="circ" style="width:56px;height:44px;border-radius:10px;font-size:17px;font-weight:700;background:${S.mark===n?V('ind'):'#fff'};color:${S.mark===n?'#fff':V('g7')};border:1px solid ${S.mark===n?V('ind'):V('g3')};cursor:pointer">${n}</div>`;
  const reasons=['Partly correct reasoning','AI misread handwriting','Alternative method','Other'];
  const dlg=`<div data-go="T4" style="position:absolute;inset:0;background:rgba(31,35,40,.4)"></div>
  <div class="card col" style="position:absolute;left:420px;top:190px;width:600px;gap:16px;padding:28px;box-shadow:0 20px 48px rgba(0,0,0,.25)">
    <div class="row"><div class="col">${t('Override mark · Q3',22,700)}${t('Compare 3/4 and 2/3 · Adam',13,400,'g5')}</div><div class="sp"></div>${circ('x',{d:36,is:16,go:'T4'})}</div>
    <div class="row" style="gap:16px;align-items:flex-end"><div class="col" style="gap:6px;width:170px;padding:14px;border-radius:12px;background:var(--bgt)">${t('AI suggested',12,400,'g5')}${t('0 / 2',22,700,'g7')}</div>${ic('arrowL',22,V('g5')).replace('<svg','<svg style="transform:rotate(180deg)"')}<div class="col" style="gap:6px">${t('Your mark',12,400,'g5')}<div class="row" style="gap:8px">${['0','1','2'].map(seg).join('')}</div></div></div>
    <div class="col" style="gap:8px">${t('Reason (required)',12.5,600,'g7')}<div class="row" style="gap:8px;flex-wrap:wrap">${reasons.map(r=>{const on=S.reason===r;return `<span data-reason="${r}" role="button" tabindex="0" class="chip" style="cursor:pointer;padding:7px 12px;font-size:12.5px;font-weight:600;background:${on?V('indt'):'#fff'};color:${on?V('ind'):V('g7')};border:1px solid ${on?V('ind'):V('g3')}">${on?'✓ ':''}${r}</span>`;}).join('')}</div></div>
    <textarea style="font:inherit;font-size:13px;color:var(--g7);padding:12px;border-radius:10px;border:1px solid var(--g3);height:64px;resize:none">Adam shaded both fraction bars correctly but picked the wrong one. 1 mark for the method.</textarea>
    <div class="row" style="gap:8px">${toggle(true,true)}${t('Mention this in Adam’s feedback',13)}</div>
    <div style="padding:12px;border-radius:10px;background:var(--bgt)">${t('Logged as your override (undo for 10 s). The AI learns only from corrections you confirm.',12,400,'g7')}</div>
    <div class="row" style="gap:10px"><div class="sp"></div>${tbtn('Cancel · keep AI mark',{kind:'secondary',go:'T4'})}<div data-save-override>${tbtn('Save override',{kind:S.reason?'primary':'disabled'})}</div></div>
  </div>`;
  return base.slice(0,base.lastIndexOf('</div>'))+dlg+'</div>';
}

// ---------- PARENT ----------
function phone(inner,active){
  const tabs=[['home','Home','P1'],['chart','Report','P2'],['msg','Messages','P1'],['settings','Settings','P3']];
  return `<div class="scr kid" style="width:390px;height:844px;padding:0;gap:0;border-radius:40px;background:var(--bgp)">
  <div class="row" style="padding:12px 26px">${t('9:41',15,800)}<div class="sp"></div><i style="width:24px;height:12px;border-radius:3px;background:var(--g9)"></i></div>
  <div class="col fill" style="gap:14px;padding:6px 18px 14px">${inner}</div>
  <div class="row" style="justify-content:space-between;padding:10px 14px 28px;background:#fff;border-top:1px solid var(--g2)">${tabs.map(([i,l,go])=>{const a=l===active;return `<div class="col ctr" data-go="${go}" role="button" tabindex="0" style="gap:3px;padding:0 8px">${ic(i,22,V(a?'ind':'g5'))}${t(l,11,a?800:400,a?'ind':'g5')}</div>`;}).join('')}</div></div>`;
}
const langPill=()=>`<div class="row" style="padding:3px;border-radius:999px;background:#fff;border:1.2px solid var(--g2)">${['EN','AR'].map(x=>{const on=(S.plang||'EN')===x;return `<span class="chip" data-plang="${x}" role="button" tabindex="0" style="cursor:pointer;padding:4px 12px;font-size:12px;font-weight:800;background:${on?V('ind'):'transparent'};color:${on?'#fff':V('g5')}">${x==='AR'?'عربي':'EN'}</span>`;}).join('')}</div>`;
const pcard=(inner,style='')=>`<div class="col" style="gap:10px;padding:16px;border-radius:22px;background:#fff;border:1.2px solid var(--g2);${style}">${inner}</div>`;

function P1(){
  return phone(`<div class="row" style="gap:8px"><div class="col">${t('Good evening, Nour',13,400,'g5')}${t('Adam’s progress',24,800)}</div><div class="sp"></div>${langPill()}</div>
  ${pcard(`<div class="row">${t('Fractions quiz · 8 Oct',13,400,'g5')}<div class="sp"></div>${chip('Checked by Mr. Ramy',{bg:'grnt',c:'grn',icon:'check',size:11})}</div><div class="row end" style="gap:6px">${t('18',38,800)}${t('/ 25',17,700,'g5')}</div><div class="row" style="gap:8px">${[['Strong','Adding fractions','grnt','grn'],['To practise','Comparing fractions','ambt','amb']].map(([k,v,b,c])=>`<div class="col fill" style="gap:2px;padding:10px;border-radius:14px;background:${V(b)}">${t(k,11,800,c)}${t(v,13,800)}</div>`).join('')}</div>`)}
  <div class="row" style="gap:12px;padding:14px;border-radius:22px;background:var(--indt)">${circ('play',{d:44,bg:'ind',c:'wh',border:false,is:18,f:true,say:'@nour'})}<div class="col fill" style="gap:5px">${t('Mr. Ramy’s note about Adam',14,800)}${wave(20,14,'ind',3)}</div>${t('0:24',12,400,'g7')}</div>
  <div class="col" style="gap:8px;padding:16px;border-radius:22px;background:#FFFBF2;border:1.2px solid #EFD9A6"><div class="row" style="gap:8px">${ic('heart',18,V('amb'))}${t('Adam needs a little help with',13,400,'g7')}</div>${t('Comparing fractions',20,800)}${t('Mr. Ramy confirmed this after Adam tried two short practice tests.',13,400,'g7','line-height:1.45')}${btn('How to help at home',{icon:'chevR',size:16,h:48,go:'P2'})}</div>
  ${pcard(`<div class="row">${t('Last 4 exams',15,800)}<div class="sp"></div>${t('See report',13,700,'ind','cursor:pointer" data-go="P2')}</div><div class="row fill" style="gap:20px;justify-content:center;align-items:flex-end">${[['17 Sep',.64],['24 Sep',.58],['1 Oct',.68],['8 Oct',.72]].map(([d,v],i)=>`<div class="col ctr" style="gap:4px"><i style="display:block;width:38px;height:${v*90}px;border-radius:8px 8px 0 0;background:${i===3?V('ind'):'#C9CAF3'}"></i>${t(d,11,400,'g5')}</div>`).join('')}</div>`,'flex:1')}`,'Home');
}
function P2(){
  return phone(`<div class="row" style="gap:10px">${circ('arrowL',{d:40,is:18,go:'P1'})}<div class="col">${t('Adam’s report',20,800)}${t('Maths · Term 1',12,400,'g5')}</div><div class="sp"></div>${ra('Adam is doing well at adding and taking away. He needs practice comparing fractions. This week, try pizza fractions for ten minutes.',36)}</div>
  ${pcard(`${t('Doing well',15,800,'grn')}<div class="row" style="gap:6px;flex-wrap:wrap">${['Adding','Taking away','Adding fractions'].map(s=>chip(s,{bg:'grnt',c:'grn',size:12})).join('')}</div>`,'padding:14px;gap:8px')}
  ${pcard(`<div class="row">${t('Needs practice',15,800,'amb')}<div class="sp"></div>${chip('Confirmed by teacher',{bg:'ambt',c:'amb',size:11})}</div>${t('Comparing fractions',18,800)}<div class="row" style="gap:10px;padding:10px;border-radius:12px;background:var(--bgp)"><div style="width:108px;height:44px;border-radius:8px;background:#FBFBF8;border:1px solid var(--g2);padding:11px 8px;font:800 14px Nunito;color:var(--ink);flex:none">2/3 is bigger</div>${t('He thought a bigger bottom number means a bigger piece.',13,400,'g7','line-height:1.4')}</div>`,'padding:14px;gap:8px')}
  <div class="col" style="gap:9px;padding:16px;border-radius:20px;background:var(--indt)"><div class="row">${t('This week at home',14,800,'ind')}<div class="sp"></div>${chip('10 min',{bg:'wh',c:'ind',icon:'clock',size:11})}</div>${t('Pizza fractions',18,800)}
    ${['Draw two pizzas of the same size.','Cut one into 4 slices, the other into 3.','Colour 3 of 4 and 2 of 3. Which is more pizza?'].map((s,i)=>`<div class="row top" style="gap:10px"><span class="circ" style="width:24px;height:24px;border:none;font:800 12px Nunito;color:var(--ind)">${i+1}</span>${t(s,14,400,'g7','line-height:1.4')}</div>`).join('')}
    <div data-done>${S.done?btn('Done! Mr. Ramy can see it',{bg:'grn',icon:'check',size:16,h:48,cls:'fill',}):btn('Mark as done',{icon:'check',size:16,h:48})}</div>${t('Mr. Ramy will see that you practised together.',12,400,'g7')}</div>
  ${btn('Message Mr. Ramy',{bg:'wh',c:'g9',border:'g3',icon:'msg',size:16,h:48})}`,'Report');
}
function P3(){
  return phone(`<div class="row" style="gap:10px">${circ('arrowL',{d:40,is:18,go:'P1'})}${t('Privacy &amp; consent',20,800)}</div>
  <div class="row top" style="gap:10px;padding:12px;border-radius:18px;background:#fff;border:1.2px solid var(--g2)">${ic('shield',22,V('ind'))}${t('You decide which of Adam’s data the class app may use. You can change this at any time.',13,400,'g7','line-height:1.45')}</div>
  ${[['mic','Voice recordings','Adam can say short answers in practice tests. Only Mr. Ramy hears them.'],['pencil','Handwriting samples','Helps read Adam’s 1s and 7s. Only Mr. Ramy can confirm changes.'],['speaker','Read-aloud feedback','Questions and feedback read to Adam in English or German.']].map(([i,ti,d])=>`<div class="col" style="gap:4px;padding:10px 14px;border-radius:18px;background:#fff;border:1.2px solid var(--g2)"><div class="row" style="gap:10px">${circ(i,{d:34,bg:'indt',c:'ind',border:false,is:16})}${t(ti,15,800)}<div class="sp"></div>${toggle(true)}</div>${t(d,12.5,400,'g7','line-height:1.4')}<div class="row" style="gap:6px">${ic('clock',13,V('g5'))}${t('Kept for this school year',11.5,400,'g5')}</div></div>`).join('')}
  <div class="row" style="gap:10px;padding:12px 14px;border-radius:18px;background:#fff;border:1.2px solid var(--g2)">${ic('globe',18,V('ind'))}${t('Report language',14,700)}<div class="sp"></div>${langPill()}</div>
  ${btn('Download Adam’s data',{bg:'wh',c:'g9',border:'g3',icon:'download',size:15,h:46})}
  <div data-delete>${btn('Delete voice recordings',{bg:'wh',c:'red',border:'redt',icon:'trash',size:15,h:46,cls:'fill'})}</div>`,'Settings');
}


// ---------- ONBOARDING ----------
function O0(){
  const L=[['N','ind'],['A','teal'],['G','amb'],['A','cor'],['H','grn'],['N','ind'],['Y','amb']];
  const roles=[['star','I’m a student','Adam & Lina · picture login','ind','indt','S0'],['check','I’m a teacher','Mr. Ramy · grade with AI','teal','tealt','T1'],['heart','I’m a parent','Mrs. Nour · home practice','cor','cort','P1']];
  const blobs=[[60,90,140,'indt'],[880,70,110,'ambt'],[820,560,170,'grnt'],[40,560,120,'cort'],[470,40,70,'tealt']];
  return `<div class="scr kid onb" style="width:1024px;height:768px;background:var(--cream);align-items:center;justify-content:center;gap:22px">
  ${blobs.map(([x,y,d,c],i)=>`<i class="blob" style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;background:${V(c)};animation-delay:${-i*1.3}s"></i>`).join('')}
  <div class="row" style="position:absolute;top:28px;left:32px;right:32px">${chip('by AKWA Team · CSEN 909',{bg:'wh',c:'g7',size:13})}<div class="sp"></div>${ra('Welcome to Nagahny! Who are you? Tap student, teacher, or parent.')}</div>
  <img class="kids" src="img/nagahny-kids.png" alt="Two cheerful schoolchildren">
  <div class="wordmark" aria-label="NAGAHNY">${L.map(([ch,c],i)=>`<span style="color:${V(c)};animation-delay:${.08*i}s">${ch}</span>`).join('')}</div>
  <div class="row" style="gap:12px;margin-top:-10px">${t('نجّحني',26,700,'g5','font-family:Cairo')}<i style="width:6px;height:6px;border-radius:3px;background:var(--g3)"></i>${t('Every child’s progress, checked by their teacher',20,700,'g7')}</div>
  <div class="row" style="gap:18px;margin-top:10px">${roles.map(([i,ti,sub,c,b,g],k)=>`<div class="card col ctr role" data-go="${g}" role="button" tabindex="0" style="width:250px;gap:10px;padding:22px;border-radius:26px;animation-delay:${.6+k*.1}s">${circ(i,{d:76,bg:b,c,border:false,is:36,f:i!=='check'})}${t(ti,21,800)}${t(sub,14,400,'g5','text-align:center')}</div>`).join('')}</div>
  <div class="row" style="gap:8px;margin-top:6px">${['English','Deutsch','العربية'].map(l=>chip(l,{bg:'wh',c:'g7',size:13})).join('')}</div>
  </div>`;
}

// ---------- registry ----------
const SCREENS={
  O0:['O0 · Onboarding · NAGAHNY',O0],
  S0:['S0 · Login',()=>S0(false)], S0e:['S0e · Login · wrong picture',()=>S0(true)],
  S1a:['S1a · Adam · Home (Junior)',()=>homeAdam(false)], S1n:['S1n · Adam · Messages',()=>homeAdam(true)], S1b:['S1b · Lina · Home (Explorer)',S1b],
  S2:['S2 · Upload · Camera',S2], S2b:['S2b · Upload · Sent',S2b], S3a:['S3a · Adam · Results',S3a], S3b:['S3b · Lina · Results',S3b],
  S4:['S4 · Mini-test · Speak',S4], S4b:['S4b · Mini-test · Find the mistake',S4b], S4c:['S4c · Mini-test · Done',S4c], S5:['S5 · Lina · Progress',S5], S5a:['S5a · Adam · My stars',S5a],
  T1:['T1 · Teacher dashboard',T1], T2:['T2 · Batch scan',T2], T3:['T3 · Verify text',()=>T3(false)], T3de:['T3de · Verify text · German',()=>T3(true)], T4:['T4 · Grades & red flags',T4], T4o:['T4o · Override mark',T4o], T4m:['T4m · Release',T4m], T5:['T5 · Student profile',T5],
  P1:['P1 · Parent home',P1], P2:['P2 · Parent report',P2], P3:['P3 · Parent privacy',P3]
};

// ---------- runtime ----------
const stage=document.getElementById('stage'), wrap=document.getElementById('stageWrap'), picker=document.getElementById('screenPicker');
picker.innerHTML=Object.entries(SCREENS).map(([k,[n]])=>`<option value="${k}">${n}</option>`).join('');
picker.onchange=()=>go(picker.value);
// Study mode (?study): usability test of the student side. Opens on Lina's home, no menu, student screens only.
const STUDY=new URLSearchParams(location.search).has('study');
const STUDY_OK=['S1b','S2','S2b','S3b','S4','S4b','S4c','S5'];
if(STUDY){ document.body.classList.add('clean','study'); S.who='lina'; }
function current(){const k=location.hash.replace('#/','');if(STUDY) return STUDY_OK.includes(k)?k:'S1b';return SCREENS[k]?k:'O0';}
function go(k){ if(STUDY&&!STUDY_OK.includes(k)) k='S1b'; if(location.hash!=='#/'+k) location.hash='#/'+k; else render(); }
function fit(){const el=stage.firstElementChild; if(!el) return; const w=el.offsetWidth,h=el.offsetHeight; const sc=Math.min((wrap.clientWidth-32)/w,(wrap.clientHeight-32)/h,1.25); stage.style.transform=`scale(${sc})`; stage.style.width=w+'px'; stage.style.height=h+'px';}

// ----- translations (German child UI, Arabic parent UI) -----
const DE={'Adam, tap your secret picture':'Adam, tippe auf dein geheimes Bild','Who are you? Tap your picture.':'Wer bist du? Tippe auf dein Bild.','Who are you?':'Wer bist du?','Tap your picture':'Tippe auf dein Bild','Tap the speaker to hear this again.':'Tippe auf den Lautsprecher, um es nochmal zu hören.','Teacher or parent? Sign in here':'Lehrkraft oder Eltern? Hier anmelden','That’s not your picture. Let’s try again!':'Das ist nicht dein Bild. Versuch es nochmal!','Let’s go!':'Los geht’s!',
 'Hi Adam! What do you want to do? My results. Let’s practise. My stars.':'Hallo Adam! Was möchtest du machen? Meine Ergebnisse. Lass uns üben. Meine Sterne.','Hi, Adam!':'Hallo, Adam!','What do you want to do?':'Was möchtest du machen?','Mr. Ramy sent you a message':'Herr Ramy hat dir eine Nachricht geschickt','Tap to listen · 0:24':'Tippen zum Anhören · 0:24','My results':'Meine Ergebnisse','Your quiz is checked!':'Dein Test ist korrigiert!','Let’s practise!':'Lass uns üben!','5 short questions':'5 kurze Fragen','My stars':'Meine Sterne','See how you grow':'Sieh, wie du wächst','Your teacher scans your exams for you':'Deine Lehrkraft scannt deine Tests für dich','Messages from Mr. Ramy':'Nachrichten von Herrn Ramy','A voice message for you':'Eine Sprachnachricht für dich','New practice for you':'Neue Übung für dich',
 'Which fraction is bigger? Three quarters, or two thirds?':'Welcher Bruch ist größer? Drei Viertel oder zwei Drittel?','Which fraction is':'Welcher Bruch ist','bigger?':'größer?','Let’s practise · Comparing fractions':'Üben · Brüche vergleichen','Listen again':'Nochmal hören','Highlight words':'Wörter markieren','Yes, that’s right':'Ja, richtig','Say it again':'Nochmal sagen','You chose this':'Deine Wahl','Tap the microphone and say your answer':'Tippe aufs Mikrofon und sag deine Antwort','Or tap a card above. Mr. Ramy checks anything the app is not sure about.':'Oder tippe auf eine Karte. Herr Ramy prüft alles, wo die App unsicher ist.','Listening…':'Ich höre zu…','Say your answer out loud':'Sag deine Antwort laut','three quarters':'drei Viertel','two thirds':'zwei Drittel','You said: ':'Du hast gesagt: '};
const AR={'Good evening, Nour':'مساء الخير يا نور','Adam’s progress':'تقدّم آدم','Fractions quiz · 8 Oct':'اختبار الكسور · ٨ أكتوبر','Checked by Mr. Ramy':'راجعه مستر رامي','To practise':'يحتاج تمرين','Strong':'متميّز','Adding fractions':'جمع الكسور','Comparing fractions':'مقارنة الكسور','Mr. Ramy’s note about Adam':'رسالة مستر رامي عن آدم','Adam needs a little help with':'آدم محتاج مساعدة بسيطة في','Mr. Ramy confirmed this after Adam tried two short practice tests.':'مستر رامي أكّد ده بعد ما آدم جرّب اختبارين تدريب قصيرين.','How to help at home':'إزاي تساعديه في البيت','Last 4 exams':'آخر ٤ امتحانات','See report':'التقرير',
 'Adam is doing well at adding and taking away. He needs practice comparing fractions. This week, try pizza fractions for ten minutes.':'آدم شاطر في الجمع والطرح، ومحتاج يتمرن على مقارنة الكسور. الأسبوع ده جربوا لعبة كسور البيتزا عشر دقايق.','Adam’s report':'تقرير آدم','Maths · Term 1':'رياضيات · الترم الأول','Doing well':'شاطر في','Taking away':'الطرح','Needs practice':'يحتاج تمرين','Confirmed by teacher':'أكّده المدرّس','He thought a bigger bottom number means a bigger piece.':'افتكر إن الرقم اللي تحت لما يكبر، الحتة بتكبر.','This week at home':'تمرين الأسبوع في البيت','10 min':'١٠ دقايق','Pizza fractions':'كسور البيتزا','Draw two pizzas of the same size.':'ارسموا بيتزتين بنفس الحجم.','Cut one into 4 slices, the other into 3.':'قسّموا واحدة ٤ حتت والتانية ٣.','Colour 3 of 4 and 2 of 3. Which is more pizza?':'لوّنوا ٣ من ٤ و٢ من ٣. أنهي فيهم بيتزا أكتر؟','Done! Mr. Ramy can see it':'تمام! مستر رامي هيشوفها','Mark as done':'خلّصنا','Mr. Ramy will see that you practised together.':'مستر رامي هيعرف إنكم اتمرنتوا سوا.','Message Mr. Ramy':'ابعتي رسالة لمستر رامي','Adding':'الجمع',
 'Privacy &amp; consent':'الخصوصية والموافقة','You decide which of Adam’s data the class app may use. You can change this at any time.':'إنتي اللي بتقرري أنهي بيانات لآدم التطبيق يستخدمها، وتقدري تغيّري ده في أي وقت.','Voice recordings':'التسجيلات الصوتية','Handwriting samples':'عيّنات الخط','Read-aloud feedback':'قراءة الملاحظات بصوت عالي','Kept for this school year':'محفوظة للسنة الدراسية دي','Report language':'لغة التقرير','Download Adam’s data':'تحميل بيانات آدم','Delete voice recordings':'مسح التسجيلات الصوتية','Adam can say short answers in practice tests. Only Mr. Ramy hears them.':'آدم يقدر يقول إجابات قصيرة في التمارين، ومستر رامي بس اللي بيسمعها.','Helps read Adam’s 1s and 7s. Only Mr. Ramy can confirm changes.':'بتساعد في قراءة الـ ١ والـ ٧ بتوع آدم، ومستر رامي بس اللي يأكّد أي تغيير.','Questions and feedback read to Adam in English or German.':'الأسئلة والملاحظات بتتقرا لآدم بالإنجليزي أو الألماني.',
 '>Home<':'>الرئيسية<','>Report<':'>التقرير<','>Messages<':'>الرسائل<','>Settings<':'>الإعدادات<'};
const trans=(h,d)=>Object.keys(d).sort((a,b)=>b.length-a.length).reduce((x,k)=>x.split(k).join(d[k]),h);
function post(k,h){
  if(S.lang==='DE'&&['S0','S0e','S1a','S1n','S4'].includes(k)) h=trans(h,DE);
  if(S.plang==='AR'&&k[0]==='P') h=trans(h,AR).replace('<div class="scr kid"','<div dir="rtl" class="scr kid ar"');
  if(k==='T1'&&S.released) h=h.replace('>8 papers<','>7 papers<').replace('>3 marks lowered by AI<','>2 marks lowered by AI<');
  return h;
}

// ----- labels that become active anywhere they appear -----
const LABELS={
 'Message Adam':()=>modal('msg','Adam'),'Message parent':()=>modal('msg','Mrs. Nour (Adam’s mother)'),'Message Mr. Ramy':()=>modal('msg','Mr. Ramy'),'ابعتي رسالة لمستر رامي':()=>modal('msg','Mr. Ramy'),
 'Ask a colleague':()=>modal('colleague'),'Help & guides':()=>modal('help'),'Shortcuts ?':()=>modal('keys'),
 'Send group mini-test':()=>{chime();toast('Mini-test “Comparing fractions” sent to 9 students · results arrive in your Grades queue',4500);},
 'Upload from students':()=>{toast('1 new upload: Lina · Science test · 3 pages → added to “Verify text”',4500);},
 'Set aside':()=>toast('Q3 set aside · it waits in “Set aside (1)” until you come back',3500),
 'Approve all Probably fine · 12':()=>{S.approved=true;chime();render();toast('12 “Probably fine” answers approved <b data-act="unapprove">Undo · 10 s</b>');},
 'Accept alternative method':()=>{chime();toast('Q5 marked 3 / 3 · alternative method accepted and logged',3500);},
 'Download Adam’s data':()=>toast('Preparing Adam’s data as a ZIP · we’ll send you a link',3500),'تحميل بيانات آدم':()=>toast('بنجهّز بيانات آدم · هنبعتلك لينك',3500),
 'Override mark':()=>go('T4o'),'See all':()=>go('S5'),'Search students…':()=>go('T5'),
 'Upload exam':null
};
function activate(root){
  root.querySelectorAll('.tbtn,.btn,.row,.chip,span').forEach(el=>{
    const txt=el.textContent.replace(/\s+/g,' ').trim(); const fn=LABELS[txt];
    if(!fn||el.dataset.go||el.closest('[data-act],[data-go],[data-say]')||el.classList.contains('disabled')) return;
    if([...el.children].some(c=>c.textContent.replace(/\s+/g,' ').trim()===txt&&(c.matches('.tbtn,.btn,.row,.chip,span')))) return;
    el.dataset.label=txt; el.setAttribute('role','button'); el.tabIndex=0; el.style.cursor='pointer';
  });
}

// ----- modals (message, colleague, help, shortcuts) -----
function modal(kind,who){S.modal={kind,who,rec:0}; render();}
function modalHTML(){
  const m=S.modal; if(!m) return '';
  const kid=current()[0]==='P'; const W=kid?340:560;
  const box=(inner)=>`<div class="mback" data-act="mclose"></div><div class="card col modal" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:${W}px;gap:14px;padding:24px;box-shadow:0 20px 48px rgba(0,0,0,.25);z-index:5;font-family:Inter">${inner}</div>`;
  const head=(ti,sub)=>`<div class="row"><div class="col">${t(ti,19,700)}${sub?t(sub,12.5,400,'g5'):''}</div><div class="sp"></div><span data-act="mclose">${circ('x',{d:34,is:15})}</span></div>`;
  if(m.kind==='msg'){
    const toKid=m.who==='Adam';
    const txt=toKid?'Great job on your fractions quiz, Adam! Tomorrow we will practise comparing fractions together.':m.who==='Mr. Ramy'?'Hello Mr. Ramy, we did the pizza activity tonight. Adam enjoyed it!':'Hello Mrs. Nour, Adam is doing well with adding fractions. Please try the pizza activity in his report this week.';
    const rec=m.rec===1?`<div class="row" style="gap:10px;padding:10px 12px;border-radius:10px;background:var(--redt)"><i class="recdot"></i>${t('Recording…',13,600,'red')}<span class="wave live">${wave(18,14,'red',3).replace(/^<div class="wave">|<\/div>$/g,'')}</span><div class="sp"></div><span data-act="recstop">${tbtn('Stop',{kind:'secondary',size:12.5,cls:'sm'})}</span></div>`
      :m.rec===2?`<div class="row" style="gap:10px;padding:10px 12px;border-radius:10px;background:var(--indt)">${circ('play',{d:30,bg:'ind',c:'wh',border:false,is:12,f:true,say:toKid?'@adam':'@nour'})}${wave(20,14,'ind',3)}${t('Voice note · 0:12',12.5,600)}<div class="sp"></div><span data-act="recdel" style="font-size:12px;color:var(--g5);cursor:pointer">Delete</span></div>`
      :`<span data-act="rec">${tbtn('Record a voice note',{kind:'soft',icon:'mic',size:13})}</span>`;
    return box(`${head('Message '+m.who,toKid?'Adam hears it read aloud in Junior mode':m.who==='Mr. Ramy'?'Your teacher replies in the app':'Sent in Arabic, her report language')}
      <textarea style="font:inherit;font-size:13.5px;color:var(--g9);padding:12px;border-radius:10px;border:1px solid var(--g3);height:92px;resize:none">${txt}</textarea>
      ${kid?'':rec}${toKid?`<div class="row" style="gap:8px">${toggle(true,true)}${t('Read it aloud to Adam',13)}</div>`:''}
      <div class="row" style="gap:10px"><div class="sp"></div><span data-act="mclose">${tbtn('Cancel',{kind:'secondary'})}</span><span data-act="msend">${tbtn('Send',{icon:'send'})}</span></div>`);
  }
  if(m.kind==='colleague') return box(`${head('Ask a colleague','Get a second opinion on an unclear answer')}
      <div class="row" style="gap:12px;padding:12px;border-radius:10px;background:var(--bgt)"><div style="width:120px;height:46px;border-radius:6px;background:#FBFBF8;border:1px solid var(--g2);padding:9px 10px;font:800 20px Nunito;color:var(--ink)">1? / 3</div>${t('Q3 · Adam · Is the first digit a 1 or a 7?',13,600)}</div>
      <div class="col" style="gap:6px">${t('Send to',12.5,600,'g7')}<div class="row" style="gap:8px">${['Ms. Nadine · Grade 2A','Mr. Karim · Grade 3B'].map((n,i)=>`<span class="chip" data-act="pickcol" data-n="${i}" style="cursor:pointer;padding:7px 12px;font-size:12.5px;background:${(m.col||0)===i?V('indt'):'#fff'};color:${(m.col||0)===i?V('ind'):V('g7')};border:1px solid ${(m.col||0)===i?V('ind'):V('g3')}">${(m.col||0)===i?'✓ ':''}${n}</span>`).join('')}</div></div>
      <textarea style="font:inherit;font-size:13px;padding:10px;border-radius:10px;border:1px solid var(--g3);height:60px;resize:none">Could you check this digit? I think it’s a 1.</textarea>
      ${t('The answer is set aside until they reply. Their choice is saved only after you confirm it.',12,400,'g5')}
      <div class="row" style="gap:10px"><div class="sp"></div><span data-act="mclose">${tbtn('Cancel',{kind:'secondary'})}</span><span data-act="colsend">${tbtn('Send request',{icon:'send'})}</span></div>`);
  if(m.kind==='help') return box(`${head('Help & guides','NAGAHNY in four steps')}
      ${[['scan','Scan','Scan the whole class stack. AKWA sorts pages by student.'],['eye','Verify text','Check only the answers marked “Check this”. ↵ confirms.'],['check','Grade','The AI suggests marks with a reason. You confirm or override.'],['send','Release','Nothing reaches students or parents until you release.']].map(([i,a,b])=>`<div class="row top" style="gap:12px">${circ(i,{d:34,bg:'indt',c:'ind',border:false,is:15})}<div class="col">${t(a,14,700)}${t(b,12.5,400,'g7')}</div></div>`).join('')}
      <div class="row"><div class="sp"></div><span data-act="mclose">${tbtn('Got it')}</span></div>`);
  if(m.kind==='keys') return box(`${head('Keyboard shortcuts','Verify text and grading')}
      ${[['↵','Confirm the next answer'],['1 / 7','Resolve a 1-or-7 digit'],['S','Set aside'],['A','Approve all “Probably fine”'],['?','Show this list']].map(([k,l])=>`<div class="row" style="gap:12px"><span class="kbd" style="min-width:44px;text-align:center;border:1px solid var(--g2);font-size:12px">${k}</span>${t(l,13)}</div>`).join('')}
      <div class="row"><div class="sp"></div><span data-act="mclose">${tbtn('Close')}</span></div>`);
  return '';
}

// ----- sounds -----
let AC; function tone(fs,dur=.16,type='sine',vol=.08){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t0+i*dur*.8);g.gain.linearRampToValueAtTime(vol,t0+i*dur*.8+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+i*dur*.8+dur*1.6);o.connect(g).connect(AC.destination);o.start(t0+i*dur*.8);o.stop(t0+i*dur*.8+dur*1.8);});}catch(e){}}
const chime=()=>tone([660,880,1320],.14);
const fanfare=()=>tone([523,659,784,1047,1319],.15,'triangle',.07);
const oops=()=>tone([330,262],.18,'sine',.06);
const shutter=()=>{try{AC=AC||new AudioContext();const b=AC.createBuffer(1,AC.sampleRate*.08,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.25;s.buffer=b;s.connect(g).connect(AC.destination);s.start();}catch(e){}};
function confetti(){const cols=['#F5B301','#E8553F','#5B5BD6','#2E9E6A','#0E9F98','#FFE58A'];const layer=document.createElement('div');layer.className='confetti';for(let i=0;i<90;i++){const p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.background=cols[i%6];p.style.animationDelay=Math.random()*.6+'s';p.style.animationDuration=1.6+Math.random()*1.4+'s';p.style.transform=`rotate(${Math.random()*360}deg)`;layer.appendChild(p);}document.body.appendChild(layer);setTimeout(()=>layer.remove(),3600);}

// ----- voices: all audio is in English -----
const VO={
 adam:{file:'ramy-adam',ar:'هاي يا آدم يا حبيبي! برافو عليك بجد في الـ fractions، جمعت الكسور صح خالص. بس فيه حاجة صغيرة كده: لما نقارن three quarters و two thirds، خد بالك، الرقم اللي تحت لما يكبر، الحتة بتصغر. يلا نعمل الـ practice سوا، خمس أسئلة بس، وأنا متأكد إنك هتقفلها. Keep going يا بطل!',
       en:'Hi Adam, habibi! Great work on your fractions, you added them all correctly. Just one small thing: when we compare three quarters and two thirds, remember, a bigger bottom number means smaller pieces. Let’s do the practice together, only five questions. Keep going, ya batal!'},
 lina:{file:'ramy-lina',ar:'هاي يا لينا! شغلك في سؤال الـ pizza كان ممتاز، الـ method بتاعتك صح مية في المية، بس حصلت غلطة صغيرة في الطرح. خدي بالك من كلمة remaining، يعني اللي فاضل. وعايزك تتمرني شوية على الـ comparing fractions. Great job يا لينا، كمّلي كده!',
       en:'Hi Lina! Your work on the pizza question was excellent, your method was one hundred percent right, just a small slip in the subtraction. Watch the word remaining, it means what is left. And let’s practise comparing fractions a little. Great job, Lina!'},
 nour:{file:'ramy-nour',ar:'مساء الخير يا مدام نور، أنا مستر رامي. آدم ماشي كويس جدًا في جمع الكسور، بس محتاج شوية تمرين على المقارنة بين الكسور. جرّبوا مع بعض لعبة البيتزا اللي في التقرير، عشر دقايق بس. ولو عندك أي سؤال ابعتيلي رسالة في أي وقت. شكرًا جدًا!',
       en:'Good evening Mrs. Nour, this is Mr. Ramy. Adam is doing really well adding fractions, he just needs a little practice comparing them. Try the pizza activity in his report together, only ten minutes. Message me any time. Thank you!'},
 child:{file:'child-answer',en:'three quarters',child:1}
};
let VOICES=[]; const loadV=()=>{VOICES=('speechSynthesis' in window)?speechSynthesis.getVoices():[];}; loadV(); if('speechSynthesis' in window) speechSynthesis.onvoiceschanged=loadV;
const natural=v=>/Natural|Online|Neural|Premium|Enhanced/i.test(v.name);
function pick(kind){
  const by=(f)=>VOICES.filter(f).sort((a,b)=>natural(b)-natural(a))[0];
  if(kind==='ar') return by(v=>/^ar-EG/i.test(v.lang)&&/Shakir/i.test(v.name))||by(v=>/^ar-EG/i.test(v.lang))||by(v=>/^ar/i.test(v.lang)&&/Hamed|Naayf|Maged|Tarik|Hamdan|Fahed|Bassel|Omar/i.test(v.name))||by(v=>/^ar/i.test(v.lang));
  if(kind==='ramyEn') return by(v=>/^en/i.test(v.lang)&&/Andrew|Guy|Brian|Christopher|Eric|Ryan|Thomas|Daniel|Aaron|Arthur|UK English Male|Rishi|Prabhat/i.test(v.name))||by(v=>/^en/i.test(v.lang));
  if(kind==='de') return by(v=>/^de/i.test(v.lang)&&/Katja|Amala|Seraphina|Vicki|Anna|Google/i.test(v.name))||by(v=>/^de/i.test(v.lang));
  return by(v=>/^en/i.test(v.lang)&&/Ava|Jenny|Aria|Emma|Sonia|Libby|Ana|Michelle|Samantha|Karen|Google US English|UK English Female/i.test(v.name))||by(v=>/^en/i.test(v.lang));
}
let playing=null;
function hostOf(n){let h=n;for(let i=0;i<4&&h;i++){if(h.querySelector&&h.querySelector('.wave'))return h;h=h.parentElement;}return n;}
function stopAll(){ if('speechSynthesis' in window) speechSynthesis.cancel(); if(playing){playing.audio&&playing.audio.pause(); done(playing.node);} playing=null; }
function begin(node){ if(!node) return; node.classList.add('speaking'); hostOf(node).classList.add('playing'); }
function done(node){ if(!node) return; node.classList.remove('speaking'); hostOf(node).classList.remove('playing'); }
function tts(text,node,opt={}){
  if(!('speechSynthesis' in window)) return toast('Read-aloud is not supported in this browser',3000);
  const u=new SpeechSynthesisUtterance(text); const v=opt.voice; if(v){u.voice=v;u.lang=v.lang;} else u.lang=opt.lang||'en-GB';
  u.rate=opt.rate||.95; u.pitch=opt.pitch||1; begin(node); u.onend=u.onerror=()=>{done(node); if(playing&&playing.node===node) playing=null;};
  playing={node}; speechSynthesis.speak(u);
}
function voiceNote(key,node){
  const vo=VO[key]; stopAll();
  const a=new Audio('audio/'+vo.file+'.mp3'); let fell=false;
  const fallback=()=>{ if(fell) return; fell=true;
    if(vo.child) return tts(vo.en,node,{voice:pick('app'),pitch:1.7,rate:.85});
    tts(vo.en,node,{voice:pick('ramyEn'),rate:.98,pitch:.92}); };
  a.onerror=fallback; a.onended=()=>{done(node);playing=null;};
  a.play().then(()=>{begin(node);playing={node,audio:a};}).catch(fallback);
}
function say(text,node){
  if(text[0]==='@') return voiceNote(text.slice(1),node);
  stopAll();
  if(/[\u0600-\u06FF]/.test(text)){ const en=Object.keys(AR).find(k=>AR[k]===text); text=en||text; }
  const de=S.lang==='DE'&&current()[0]==='S'; tts(text,node,{voice:pick(de?'de':'app'),lang:de?'de-DE':'en-GB',rate:.95,pitch:1.05});
}

// ----- render -----
function render(){const k=current(); stopAll();
  stage.innerHTML=post(k,SCREENS[k][1]());
  const scr=stage.firstElementChild; scr.classList.add('enter'); if(S.modal) scr.insertAdjacentHTML('beforeend',modalHTML());
  activate(scr); picker.value=k; document.title='NAGAHNY · '+SCREENS[k][0];
  const flow=k==='O0'?'':k[0]==='T'?'T1':k[0]==='P'?'P1':['S1b','S2','S2b','S3b','S5'].includes(k)||(S.who==='lina'&&k.startsWith('S4'))?'S1b':'S0';
  document.querySelectorAll('.flows button').forEach(b=>b.classList.toggle('active',b.dataset.go===flow));
  if(k==='S4c'&&!S.modal){setTimeout(()=>{confetti();fanfare();},250);}
  fit();}
let toastTimer;
function toast(html,ms=6000){const el=document.getElementById('toast'); el.innerHTML=html; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),ms);}

// ----- actions -----
const ACT={
 capture(){const np=S.pages??1; if(np>=3) return; shutter(); document.getElementById('cam').classList.add('flash'); setTimeout(()=>{S.pages=np+1; render(); if(S.pages>=3){chime(); say('All three pages are clear. You can send them to Mr. Ramy now!');}},220);},
 retake(){S.pages=Math.max(0,(S.pages??1)-1); render();},
 opt(el){S.opt=el.dataset.v; S.mic='idle'; render(); say(el.dataset.v==='3/4'?'You chose three quarters':'You chose two thirds');},
 mic(){S.mic='listening'; render(); tone([880],.12); setTimeout(()=>{ if(current()!=='S4') return; S.mic='heard'; render(); const h=(S.opt||'3/4')==='3/4'?(S.lang==='DE'?'drei Viertel':'three quarters'):(S.lang==='DE'?'zwei Drittel':'two thirds'); say(S.lang==='DE'?'Du hast gesagt: '+h+'. Stimmt das?':'You said '+h+'. Is that right?'); },2200);},
 micyes(){ if((S.opt||'3/4')==='3/4'){chime(); toast('⭐ Correct! 3 of 4 pieces is more than 2 of 3.',2500); say(S.lang==='DE'?'Richtig! Super gemacht!':'Correct! Well done!'); setTimeout(()=>{S.mic='idle';go('S4b');},1500);} else {oops(); say('Not quite. Look at the bars again. Which one has more colour?'); S.mic='idle'; render();} },
 checkstep(){ if(!S.step){say('Tap the step you think is wrong first.'); return toast('Tap a step first',2000);} if(S.step==='3'){chime(); say('Yes! Step 3 is wrong. Three quarters is the bigger fraction.'); toast('⭐ Yes! Step 3 is wrong: 3/4 is bigger.',2500); setTimeout(()=>go('S4c'),1800);} else {oops(); say('Not quite. Step '+S.step+' is true. Try another step.'); toast('Not quite · try another step',2500);} },
 rescan(){S.omar='scanning'; render(); shutter(); setTimeout(()=>{S.omar='done'; chime(); render();},1300);},
 t3conf(el){(S.t3c||(S.t3c=new Set())).add(el.dataset.q); chime(); render(); toast(el.dataset.q+' confirmed · saved as teacher-checked',2500);},
 unapprove(){S.approved=false; render();},
 t4conf(el){(S.t4c||(S.t4c=new Set())).add(el.dataset.q); chime(); render();},
 t4undo(el){S.t4c.delete(el.dataset.q); render();},
 mclose(){S.modal=null; render();},
 rec(){S.modal.rec=1; render(); tone([880],.1);},
 recstop(){S.modal.rec=2; render();},
 recdel(){S.modal.rec=0; render();},
 pickcol(el){S.modal.col=+el.dataset.n; render();},
 colsend(){const n=(S.modal.col||0)?'Mr. Karim':'Ms. Nadine'; S.modal=null; render(); chime(); toast(`Sent to ${n} · Q3 is set aside until they reply`,4000);},
 msend(){const w=S.modal.who; S.modal=null; render(); chime(); toast(w==='Adam'?'Sent to Adam · he’ll hear it read aloud next time he logs in':w==='Mr. Ramy'?'Sent to Mr. Ramy':'Sent to Mrs. Nour in Arabic',4000);},
};

document.addEventListener('click',e=>{
  const el=e.target;
  const a=el.closest('[data-act]'); if(a&&ACT[a.dataset.act]){ e.preventDefault(); return ACT[a.dataset.act](a); }
  const lb=el.closest('[data-label]'); if(lb&&LABELS[lb.dataset.label]) return LABELS[lb.dataset.label]();
  const pl=el.closest('[data-plang]'); if(pl){S.plang=pl.dataset.plang; return render();}
  const pic=el.closest('[data-pick-pic]'); if(pic){const i=+pic.dataset.pickPic; if(current()==='S0e'){S.pics=0; return go('S0');} if(i===0){S.pics=Math.min(3,S.pics+1); tone([660+S.pics*110],.12); render(); if(S.pics===3){chime(); say(S.lang==='DE'?'Super, Adam! Los geht’s!':'Well done Adam! Let’s go!');} return;} oops(); go('S0e'); return setTimeout(()=>say(S.lang==='DE'?'Das ist nicht dein Bild. Versuch es nochmal!':'That’s not your picture. Let’s try again!'),300);}
  const lg=el.closest('[data-pick]'); if(lg){S.lang=lg.dataset.pick; return render();}
  const hl=el.closest('[data-hl]'); if(hl){S.hl=!S.hl; render(); if(S.hl) say(S.lang==='DE'?'Welcher Bruch ist größer?':'Which fraction is bigger?', document.getElementById('hlword')); return;}
  const step=el.closest('[data-step]'); if(step && !el.closest('[data-say]')){S.step=step.dataset.step; tone([740],.1); return render();}
  if(el.closest('[data-evidence]')){S.evidence=true; return render();}
  const fl=el.closest('[data-flag]'); if(fl){S.flag=fl.dataset.flag; chime(); toast(S.flag==='c'?'Red flag confirmed · it will be shared when you release results':'Red flag dismissed · Adam keeps practising normally',3500); return render();}
  if(el.closest('.pick1')){S.verified=true; chime(); toast('Saved “1” to the Handwriting Fingerprint · Undo',3500); return render();}
  if(el.closest('[data-release]')){S.released=true; go('T1'); confetti(); fanfare(); return toast(`${ic('check',16,'#3DDC97')} Results released to Adam and his parent <b onclick="S.released=false;history.back()">Undo · 10 s</b>`);}
  const mk=el.closest('[data-mark]'); if(mk){S.mark=mk.dataset.mark; return render();}
  const rs=el.closest('[data-reason]'); if(rs){S.reason=S.reason===rs.dataset.reason?null:rs.dataset.reason; return render();}
  if(el.closest('[data-save-override]')){ if(!S.reason) return toast('Choose a reason first',2500); S.override=true; chime(); go('T4'); return toast(`Q3 changed to ${S.mark} / 2 · logged as your override <b onclick="S.override=false;render()">Undo · 10 s</b>`);}
  if(el.closest('[data-done]')){S.done=true; chime(); confetti(); return render();}
  if(el.closest('[data-delete]')){ toast('Adam’s voice recordings deleted <b onclick="this.parentNode.classList.remove(\'show\')">Undo · 10 s</b>'); return; }
  const tg=el.closest('[data-toggle]'); if(tg && !tg.closest('[data-hl]')){tg.classList.toggle('on'); tg.setAttribute('aria-checked',tg.classList.contains('on')); tone([tg.classList.contains('on')?880:560],.08); return;}
  const sp=el.closest('[data-say]'); if(sp){ e.stopPropagation(); if(sp.classList.contains('speaking')) return stopAll(); return say(sp.dataset.say, sp); }
  const g=el.closest('[data-go]'); if(g && g.dataset.go){ const cur=current(); if(g.dataset.go==='S4'){S.who=(STUDY||['S1b','S3b','S5'].includes(cur))?'lina':'adam'; S.mic='idle';}
    if(g.closest('.toolbar')){Object.assign(S,{pics:1,verified:false,evidence:false,flag:null,step:null,done:false,override:false,who:'adam',pages:1,mic:'idle',omar:false,unk:null,approved:false,released:false,modal:null}); S.t3c=new Set(); S.t4c=new Set();}
    if(g.dataset.go==='S0'&&cur[0]!=='S'){S.pics=1;}
    S.modal=null; return go(g.dataset.go); }
});
document.addEventListener('change',e=>{ if(e.target.dataset.change==='unk'&&e.target.value!=='Choose student…'){S.unk=e.target.value; chime(); render(); toast('Page 6 matched to '+S.unk,2500);} });
document.addEventListener('keydown',e=>{
  if(e.target.matches('textarea,input,select')) return;
  if(e.key==='Escape'){ if(S.modal) return ACT.mclose(); if(!STUDY) document.body.classList.remove('clean'); return; }
  const k=current();
  if(k==='T3'||k==='T3de'){
    if(e.key==='Enter'&&!e.target.matches('[role=button]')){const r=stage.querySelector('[data-act="t3conf"]'); if(r){e.preventDefault(); return ACT.t3conf(r);} }
    if(e.key==='1'||e.key==='7'){const b=stage.querySelector('.pick1'); if(b&&!S.verified) return b.click();}
    if(e.key==='s'||e.key==='S') return LABELS['Set aside']();
    if(e.key==='a'||e.key==='A') return LABELS['Approve all Probably fine · 12']();
  }
  if(e.key==='?') return modal('keys');
  if((e.key==='Enter'||e.key===' ') && e.target.matches('[role=button],[role=switch]')){e.preventDefault(); e.target.click();}
});
// click ripple (helps viewers follow the cursor in the video)
document.addEventListener('pointerdown',e=>{const r=document.createElement('span');r.className='ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),600);});
document.getElementById('cleanBtn').onclick=()=>{document.body.classList.add('clean'); toast('Clean view for recording · press Esc to show the menu again',2500); setTimeout(fit,50);};
window.addEventListener('hashchange',()=>{S.modal=null;render();}); window.addEventListener('resize',fit);
render();
