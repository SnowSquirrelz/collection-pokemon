
{
/* ---------- Liste FR 30e Anniversaire (source : Poképédia) ---------- */
const RAW=`001/128;Noeunoeuf;C|002/128;Noadkoko d'Alola;C|003/128;Muciole;C|004/128;Lumivole;C|005/128;Tropius;C|006/128;Ceribou;C|007/128;Ceriflor;C|008/128;Prismillon;C|009/128;Goupix;C|010/128;Feunard;C|011/128;Sulfura;C|012/128;Ho-Oh;R|013/128;Victini;C|014/128;Reshiram;R|015/128;Chochodile-ex;DR|016/128;Ramoloss;C|017/128;Lokhlass;C|018/128;Artikodin;C|019/128;Kyogre;R|020/128;Palkia;R|021/128;Amphinobi-ex;DR|022/128;Froussardine;C|053/128;Pikachu-ex;DR|054/128;Pikachu-ex;DR|055/128;Électhor;C|056/128;Zekrom;R|057/128;Zeraora;C|058/128;Toxizap;C|059/128;Salarsen;C|060/128;Salarsen;C|061/128;Morpeko;C|062/128;Miraidon;R|063/128;Mewtwo;R|064/128;Mewtwo-ex;DR|065/128;Mew;R|066/128;Mew-ex;DR|067/128;Marill;C|068/128;Azumarill;C|069/128;Mentali;C|070/128;Mentali-ex;DR|071/128;Nymphali-ex;DR|072/128;Zarbi;C|073/128;Baudrive;C|074/128;Cresselia;C|075/128;Lugulabre;C|076/128;Xerneas;R|077/128;Guérilande;C|078/128;Cosmog;C|079/128;Cosmovum;C|080/128;Lunala;R|081/128;Mordudor;C|082/128;Groudon;R|083/128;Lucario;C|084/128;Crapustule;C|085/128;Lougaroc;C|086/128;Koraidon;R|087/128;Nidoran♀;C|088/128;Nidorina;C|089/128;Miaouss d'Alola;C|090/128;Ectoplasma-ex;DR|091/128;Noctali;C|092/128;Noctali-ex;DR|093/128;Cornèbre;C|094/128;Baggiguane;C|095/128;Zorua;C|096/128;Zoroark;C|097/128;Solochi;C|098/128;Diamat;C|099/128;Trioxhydre;C|100/128;Yveltal;R|101/128;Miaouss de Galar;C|102/128;Jirachi-ex;DR|103/128;Dialga;R|104/128;Noacier;C|105/128;Solgaleo;R|106/128;Zacian;R|107/128;Zamazenta;R|108/128;Gromago;C|109/128;Drattak-ex;DR|110/128;Bébécaille;C|111/128;Écaïd;C|112/128;Ékaïser;C|113/128;Miaouss;C|114/128;Kangourex;C|115/128;Métamorph;C|116/128;Évoli;C|117/128;Évoli;C|118/128;Évoli;C|119/128;Ronflex;C|120/128;Toudoudou;C|121/128;Lugia;R|122/128;Zorua de Hisui;C|123/128;Zoroark de Hisui;C|124/128;Météno;C|125/128;Famignol;C|126/128;Poké Registre;C|127/128;Échange;C|128/128;Hyper Ball;C|129/128;Noadkoko d'Alola;IR|130/128;Sulfura;IR|131/128;Lokhlass;IR|132/128;Artikodin;IR|133/128;Électhor;IR|134/128;Salarsen;IR|135/128;Morpeko;IR|136/128;Baudrive;IR|137/128;Lugulabre;IR|138/128;Lougaroc;IR|139/128;Miaouss d'Alola;IR|140/128;Baggiguane;IR|141/128;Miaouss de Galar;IR|142/128;Gromago;IR|143/128;Ékaïser;IR|144/128;Miaouss;IR|145/128;Zorua de Hisui;IR|146/128;Famignol;IR|147/128;Chochodile-ex;SIR|148/128;Amphinobi-ex;SIR|149/128;Pikachu-ex;SIR|150/128;Pikachu-ex;SIR|151/128;Mewtwo-ex;SIR|152/128;Mew-ex;SIR|153/128;Nymphali-ex;SIR|154/128;Ectoplasma-ex;SIR|155/128;Jirachi-ex;SIR|156/128;Drattak-ex;SIR|157/128;Mewtwo-ex;FR|158/128;Mew-ex;FR|R/RGB;Mew (rouge);RGB|G/RGB;Mew (vert);RGB|B/RGB;Mew (bleu);RGB|58/102;Pikachu;CC|4/102;Dracaufeu;CC|18/132;Ondine;CC|69/132;Rondoudou d'Erika;CC|25/111;Farfuret;CC|106/105;Celebi brillant;CC|149/147;Lugia;CC|5/109;Delcatty;CC|19/109;Tyranocif obscur;CC|108/115;Cizayox ex;CC|11/113;Metalosse δ;CC|106/106;Palkia NIV.X;CC|43/146;Créhelf;CC|47/127;Nostenfert G;CC|94/102;Ectoplasma;CC|99/102;Darkrai & Cresselia;CC|100/102;Darkrai & Cresselia;CC|101/101;N;CC|85/124;Rayquaza-EX;CC|11/101;Genesect-EX;CC|106/160;M-Gardevoir-EX;CC|41/122;Amphinobi TURBO;CC|89/149;Solgaleo-GX;CC|57/111;Mouscoto-GX;CC|33/181;Pikachu et Zekrom-GX;CC|138/202;Zacian-V;CC|050/185;Raikou;CC|114/264;Mew-VMAX;CC|123/172;Arceus-VSTAR;CC|203/193;Magicarpe;CC`;
const RL={C:'Commune',R:'Rare',DR:'Double rare',IR:'Illustration rare',SIR:'Illustration spéciale rare',FR:'Futuriste rare',RGB:'RGB rare',CC:'Collection Classique',PK:'Pikachu rare'};
const SET=[];
RAW.split('|').forEach(l=>{const[n,nm,r]=l.split(';');SET.push({n,nm,r})});
for(let i=1;i<=30;i++){const k=String(22+i).padStart(3,'0')+'/128';SET.push({n:k,nm:'Pikachu '+String(i).padStart(2,'0')+'/30',r:'PK'})}
SET.forEach(c=>{c.id='n'+c.n.replace('/','-');const v=parseInt(c.n,10);c.sec=c.r==='CC'?'cc':c.r==='PK'?'pika':(c.r==='RGB'||v>128)?'sec':'main';c.o=c.sec==='cc'?1000+SET.indexOf(c):c.r==='RGB'?999:v});
SET.sort((a,b)=>a.o-b.o);
/* Lien avec TCGdex : identifiant de la carte (prix) et image officielle */
const CCMAP={'58/102':14,'4/102':1,'18/132':5,'69/132':15,'25/111':7,'106/105':24,'149/147':29,'5/109':2,'19/109':6,'108/115':25,'11/113':3,'106/106':22,'43/146':10,'47/127':11,'94/102':18,'99/102':19,'100/102':20,'101/101':21,'85/124':16,'11/101':4,'106/160':23,'41/122':9,'89/149':17,'57/111':13,'33/181':8,'138/202':28,'050/185':12,'114/264':26,'123/172':27,'203/193':30},TCGA='https://assets.tcgdex.net/fr/me/';
SET.forEach(c=>{const p3=x=>String(x).padStart(3,'0');if(c.r==='CC'){const k=CCMAP[c.n];if(k){c.tcg='30th-c-'+p3(k);c.img=TCGA+'30th-c/'+p3(k)}}else if(c.r==='RGB'){c.tcg='30th-'+c.n[0];c.img=TCGA+'30th/'+c.n[0]}else{const l=c.n.split('/')[0];c.tcg='30th-'+l;c.img=TCGA+'30th/'+l}});
const BYID=Object.fromEntries(SET.map(c=>[c.id,c]));
const SECS={main:'Principales (hors Pikachu)',pika:'Pikachu 30',sec:'Secrètes',cc:'Collection Classique'};
const SERIES={DLR:'Règne Delta','30C':'30e Anniversaire',AUT:'Autre'};
const CAT={DLR:[['Booster Règne Delta','Booster'],['Booster blister Règne Delta','Booster blister'],['Tripack Règne Delta','Tripack'],['Bundle 6 boosters Règne Delta','Bundle 6 boosters'],['Display 36 boosters Règne Delta','Display 36 boosters'],['Coffret Dresseur d\'Élite Règne Delta (Méga-Rayquaza)','Coffret Dresseur d\'Élite']],
'30C':[['Booster 30e Anniversaire','Booster'],['Booster blister 30e Anniversaire','Booster blister'],['Tripack 30e Anniversaire – Noadkoko d\'Alola','Tripack'],['Tripack 30e Anniversaire – Lucario','Tripack'],['Collection Premium 30e Anniversaire – Métamorph','Coffret / collection'],['Bundle 30e Anniversaire','Bundle 6 boosters'],['Coffret Dresseur d\'Élite 30e Anniversaire','Coffret Dresseur d\'Élite'],['Coffret Dresseur d\'Élite Pokémon Center 30e Anniversaire','Coffret Dresseur d\'Élite'],['Coffret 30e Anniversaire – Nymphali-ex','Coffret / collection'],['Coffret 30e Anniversaire – Amphinobi-ex','Coffret / collection'],['Boîte 30e Anniversaire Pokémon-ex','Coffret / collection'],['Collection classeur 30e Anniversaire','Coffret / collection'],['Collection poster 30e Anniversaire','Coffret / collection'],['Collection avec figurine 30e Anniversaire – Mew','Coffret / collection'],['Collection avec figurine 30e Anniversaire – Mewtwo','Coffret / collection'],['Pack 2 boosters 30e Anniversaire – Évoli','Coffret / collection'],['Mini-tin 30e Anniversaire','Mini-tin'],['Collection Illustration Premiers Partenaires – Série 1 (Kanto, Sinnoh, Alola)','Coffret / collection'],['Collection Illustration Premiers Partenaires – Série 2 (Johto, Unys, Galar)','Coffret / collection'],['Collection Illustration Premiers Partenaires – Série 3 (Hoenn, Kalos, Paldea)','Coffret / collection'],['Collection Ultra-Premium 30e Anniversaire – Journée (Mentali)','Coffret / collection'],['Collection Ultra-Premium 30e Anniversaire – Soirée (Noctali)','Coffret / collection']]};
const TYPES=['Booster','Booster blister','Tripack','Bundle 6 boosters','Display 36 boosters','Coffret Dresseur d\'Élite','Coffret / collection','Mini-tin','Autre'];
const TITLES={bilan:['Bilan','Ce que vaut ta collection et ce qu\'elle t\'a coûté'],scelle:['Scellé','Ton étagère de boosters, coffrets et ETB'],classeur:['Classeurs','Tes cartes, page par page'],doubles:['Doublons','Ce que tu peux vendre ou échanger'],souhaits:['Souhaits','Les cartes qu\'il te manque'],stats:['Stats','Tes meilleures cartes et ta progression'],unite:['Cartes à l\'unité','Les cartes achetées une par une'],vitrine:['Vitrine','Tes plus belles pièces']};

/* ---------- État ---------- */
let db=null,dl=null,P={},C={},S={},X={},SETS={},META={},H={},XI={},tab='bilan',sec='all',own='all',q='',fast=false,loaded=0,bnd='30C',wishAll=false,anim=true,photoMode=false,pfTarget=null;
const COLS=['products','cards30','singles','setcards','sets','meta','history','sales'],ALL=(1<<COLS.length)-1;
const $=s=>document.querySelector(s),main=$('#main');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const num=v=>{const x=parseFloat(String(v??'').replace(',','.'));return isFinite(x)?x:0};
const eur=n=>(n||0).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const age=d=>d?Math.floor((Date.now()-new Date(d+'T12:00:00'))/864e5):null;
const cls=n=>n>0.005?'pos':n<-0.005?'neg':'';
const sgn=n=>(n>0.005?'+':'')+eur(n);
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function priceTag(o){if(!o||!o.ebay)return '<span class="price old">pas de prix</span>';const a=age(o.ebayDate);return `<span class="price${a>7?' old':''}">${esc(o.src||'eBay')} ${eur(o.ebay)} · ${a===0?"aujourd'hui":a==null?'':'il y a '+a+' j'}</span>`}
function ebayUrl(s){return 'https://www.ebay.fr/sch/i.html?_nkw='+encodeURIComponent(s)+'&LH_Sold=1&LH_Complete=1'}
const eur0=n=>(n||0).toLocaleString('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:0});
const fmtD=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
const pct=p=>(p>0?'+':'')+Math.round(p*100)+' %';
const slug=s=>String(s).trim().replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'x';
/* Classeurs : 30C est intégré ; les autres extensions viennent de la collection « sets » */
function binderCards(b){if(b==='30C')return SET;const s=SETS[b];if(!s||!Array.isArray(s.cards))return[];
  return s.cards.map((x,i)=>{const a=Array.isArray(x)?x:[x.n,x.nm,x.r];return{id:b+'~'+slug(a[0]),n:String(a[0]??''),nm:String(a[1]??''),r:String(a[2]??''),tcg:String(a[3]??''),img:/^https:\/\/assets\.tcgdex\.net\//.test(a[4]||'')?String(a[4]):'',sec:'main',o:i}})}
function buildXI(){XI={};for(const b in SETS)binderCards(b).forEach(c=>XI[c.id]={...c,b,set:String(SETS[b].name||'Extension'),rl:c.r})}
const isX=id=>id.includes('~');
const getCard=id=>isX(id)?X[id]:C[id];
const cardInfo=id=>isX(id)?XI[id]||null:(BYID[id]?{...BYID[id],b:'30C',set:'30e Anniversaire',rl:RL[BYID[id].r]}:null);
function allCards(){const r=[];SET.forEach(c=>r.push({id:c.id,info:cardInfo(c.id),o:C[c.id]}));for(const id in XI)r.push({id,info:XI[id],o:X[id]});return r}

/* ---------- Sauvegarde (une écriture à la fois par document) ---------- */
const chain={},tm={},dirty={};let ver=0;
function save(path,obj){const v=++ver;dirty[path]=v;clearTimeout(tm[path]);tm[path]=setTimeout(()=>{chain[path]=(chain[path]||Promise.resolve()).then(async()=>{if(!db)return;try{obj?await db.doc(path).set(obj):await db.doc(path).delete()}catch(e){toast(e&&e.code==='quota_exceeded'?'Base pleine : supprime des éléments':'Sauvegarde impossible ('+(e&&e.code||'erreur')+')')}finally{if(dirty[path]===v)delete dirty[path]}})},450)}
const setC=(id,o)=>{C[id]=o;save('cards30/'+id,o)};
const setP=(id,o)=>{if(o)P[id]=o;else delete P[id];save('products/'+id,o)};
const setS=(id,o)=>{if(o)S[id]=o;else delete S[id];save('singles/'+id,o)};
const setX=(id,o)=>{X[id]=o;save('setcards/'+id,o)};
const setCard=(id,o)=>isX(id)?setX(id,o):setC(id,o);
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ---------- Calculs ---------- */
function totals(){
  const t={spentSealed:0,lostOpen:0,valSealed:0,val30:0,valX:0,valS:0,spentS:0,sales:0,dlr:{n:0,inv:0,val:0},c30:{n:0,inv:0,val:0,lost:0,opened:0},missing:0,owned:0,stale:0};
  for(const p of Object.values(P)){/* Reçu en échange : ne compte pas dans l'argent investi (le prix payé pour ce qui a été donné y reste) */const pr=p.from?0:num(p.price),qy=num(p.qty),op=num(p.opened),tr=num(p.traded),eb=num(p.ebay);
    t.spentSealed+=pr*(qy+op+tr);t.lostOpen+=pr*op;t.valSealed+=eb*qy;
    const g=p.set==='DLR'?t.dlr:p.set==='30C'?t.c30:null;if(g){g.n+=qy;g.inv+=num(p.price)*qy;/* carte de série : un produit reçu en échange compte pour sa part du prix de ce qui a été donné */g.val+=eb*qy}
    if(p.set==='30C'){t.c30.lost+=pr*op;t.c30.opened+=op}
    if(qy>0&&(!eb||age(p.ebayDate)>7))t.stale++}
  for(const[id,c]of Object.entries(C)){if(!BYID[id])continue;const qy=num(c.qty);t.val30+=qy*num(c.ebay);t.sales+=num(c.soldTotal);if(qy>0){t.owned++;if(!c.ebay||age(c.ebayDate)>7)t.stale++}}
  for(const[id,c]of Object.entries(X)){if(!XI[id])continue;const qy=num(c.qty);t.valX+=qy*num(c.ebay);t.sales+=num(c.soldTotal);if(qy>0){t.owned++;if(!c.ebay||age(c.ebayDate)>7)t.stale++}}
  for(const s of Object.values(S)){const qy=num(s.qty);t.valS+=qy*num(s.ebay);t.spentS+=num(s.paid);t.sales+=num(s.soldTotal);if(qy>0&&(!s.ebay||age(s.ebayDate)>7))t.stale++}
  /* Scénario « rien ouvert » : tout le scellé acheté, au prix eBay actuel (prix d'un produit du même nom si besoin) */
  const pByName={};for(const p of Object.values(P))if(num(p.ebay))pByName[p.name]=num(p.ebay);
  t.allSealed=0;t.noPrice=0;for(const p of Object.values(P)){const n=num(p.qty)+num(p.opened),eb=num(p.ebay)||pByName[p.name]||0;if(n&&!eb)t.noPrice++;t.allSealed+=eb*n}
  t.actualPath=t.valSealed+t.val30+t.sales;
  t.value=t.valSealed+t.val30+t.valX+t.valS;t.invest=t.spentSealed+t.spentS;t.net=t.value+t.sales-t.invest;return t}
function completion(){const r={};for(const k in SECS)r[k]={h:0,n:0};SET.forEach(c=>{r[c.sec].n++;if(num(C[c.id]?.qty)>0)r[c.sec].h++});return r}

/* ---------- Chiffres animés : chaque montant défile de son ancienne valeur à la nouvelle ---------- */
const CV={};
const cnt=(k,v,f)=>`<b data-k="${k}" data-v="${v}" data-f="${f||''}">${f==='s'?sgn(v):eur(v)}</b>`;
function countUp(){document.querySelectorAll('[data-k]').forEach(el=>{const k=el.dataset.k,to=num(el.dataset.v),from=CV[k]??0,f=el.dataset.f==='s'?sgn:eur;CV[k]=to;
  if(RM||Math.abs(to-from)<0.005){el.textContent=f(to);return}const t0=performance.now(),d=1000;
  const step=n=>{const p=Math.min(1,(n-t0)/d),e=1-Math.pow(1-p,3);el.textContent=f(from+(to-from)*e);if(p<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)})}

/* ---------- Rendu ---------- */
function kpis(t){const sv=$('#sv'),sn=$('#sn');sv.dataset.k='side-v';sv.dataset.v=t.value;sv.textContent=eur(RM?t.value:(CV['side-v']??0));sn.textContent='Bilan '+sgn(t.net);sn.className=cls(t.net)}
const FANC={bilan:['#ffcb05','#e0303a','#1a9384','#e0691f','#7a63c9'],classeur:['#ffcb05','#2a75bb','#1a9384','#7a63c9','#ffffff'],doubles:['#ffcb05','#e0303a','#ffffff'],souhaits:['#ffcb05','#2a75bb','#ffffff'],stats:['#ffcb05','#e0303a','#2a75bb','#e0691f'],unite:['#2a75bb','#e0303a','#ffffff'],vitrine:['#ffcb05','#e0303a','#1a9384','#2a75bb','#ffffff']};
const HC={bilan:'#2a75bb',scelle:'#e0691f',classeur:'#e0303a',doubles:'#7a63c9',souhaits:'#d9437f',stats:'#1a9384',unite:'#b88a00',vitrine:'#5b4bb5'};
const fan=k=>{const c=FANC[k]||FANC.bilan,m=(c.length-1)/2;return `<div class="fan" aria-hidden="true">${c.map((x,i)=>`<i style="background:${x};--r:${(i-m)*11}deg;--x:${(i-m)*26}px;--n:${i}"></i>`).join('')}</div>`};
function hero(t){let h1='',big='',p='',cta='',pic=fan(tab);
  if(tab==='bilan'){const pts=hist().map(h=>({x:h.d,y:num(h.value)})),r=refSnap(),dv=r?t.value-num(r.value):0;
    return `<section class="phero port"><div class="tin"><div class="pf-top"><span class="pf-l">🇫🇷 Collection totale</span>${r?`<span class="pf-d ${cls(dv)}">${sgn(dv)} · depuis le ${esc(fmtD(r.d))}</span>`:''}</div>
     ${cnt('h-v',t.value).replace('<b ','<b class="bigv" ')}<div class="pf-sub">Investi ${eur(t.invest)} · bilan <b class="${cls(t.net)}">${sgn(t.net)}</b> · ${t.owned} cartes · ${eur(t.valSealed)} de scellé</div>
     ${pts.length>=2?`<div class="pf-chart">${lineChart(pts,110)}</div>`:''}
     <label class="pf-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="hq" type="search" placeholder="Rechercher « Pikachu »" autocomplete="off" aria-label="Rechercher une carte"></label></div></section>`}
  if(tab==='bilan'){h1='Ta collection vaut aujourd\'hui';big=cnt('h-v',t.value);p=`Tu as investi <b>${eur(t.invest)}</b> et ton bilan est de <b>${sgn(t.net)}</b>, ventes comprises. Tu as ${t.owned} cartes dans tes classeurs et ${eur(t.valSealed)} de scellé en stock.`;cta='<button data-go="classeur">Ouvrir mes classeurs</button><button class="ghost" data-act="pdf">Compte rendu PDF</button>'}
  else if(tab==='scelle'){const st=Object.values(P).filter(p=>num(p.qty)>0).sort((a,b)=>num(b.ebay)*num(b.qty)-num(a.ebay)*num(a.qty)).slice(0,3),n=Object.values(P).reduce((a,p)=>a+num(p.qty),0);h1='Ton scellé vaut';big=cnt('h-s',t.valSealed);p=`${n} produit${n>1?'s':''} encore scellé${n>1?'s':''}. Tu as mis ${eur(t.lostOpen)} dans les ouvertures.`;pic=st.length?`<div class="packs" aria-hidden="true">${st.map(x=>x.photo?'':art(x.type,x.set)).join('')}</div>`:pic}
  else if(tab==='classeur'){const h=SET.filter(c=>num(C[c.id]?.qty)>0).length;h1='Ton classeur 30e Anniversaire';big=`<b>${h}<span style="font-size:.45em;opacity:.8"> / ${SET.length}</span></b>`;p=`cartes possédées, pour une valeur de ${eur(t.val30)}. Touche une pochette pour la remplir.`}
  else if(tab==='doubles'){const r=dupRows(),v=r.reduce((a,x)=>a+(num(x.o.qty)-1)*num(x.o.ebay),0),n=r.reduce((a,x)=>a+num(x.o.qty)-1,0);h1='Tes doubles valent';big=cnt('h-d',v);p=`${n} carte${n>1?'s':''} en double, à vendre ou à échanger. Tes ventes t'ont déjà rapporté ${eur(t.sales)}.`}
  else if(tab==='souhaits'){const w=allCards().filter(({info,o})=>info&&!num(o?.qty)&&o?.wish),v=w.reduce((a,x)=>a+num(x.o?.ebay),0);h1='Ta liste de souhaits';big=`<b>${w.length}<span style="font-size:.45em;opacity:.8"> carte${w.length>1?'s':''}</span></b>`;p=`Budget pour toutes les trouver : ${eur(v)}.`}
  else if(tab==='stats'){h1='Tes cartes valent';big=cnt('h-c',t.val30+t.valX+t.valS);p=`${t.owned} cartes différentes. Retrouve ton top 10, la valeur par rareté et tes plus-values.`}
  else if(tab==='vitrine'){const r=allCards().filter(({info,o})=>info&&num(o?.qty)>0&&HOLO.has(info.r)).length,sn=Object.values(P).reduce((a,p)=>a+num(p.qty),0);h1='Ma collection Pokémon';big=`<b>${t.owned}<span style="font-size:.45em;opacity:.8"> cartes</span></b>`;p=`dont ${r} cartes rares, et ${sn} produit${sn>1?'s':''} scellé${sn>1?'s':''} sur l'étagère.`}
  else {const n=Object.values(S).reduce((a,s)=>a+num(s.qty),0);h1='Tes cartes à l\'unité valent';big=cnt('h-u',t.valS);p=`${n} carte${n>1?'s':''} achetée${n>1?'s':''} pour ${eur(t.spentS)}.`}
  big=big.replace('<b ','<b class="bigv" ').replace(/^<b>/,'<b class="bigv">');
  return `<section class="phero" style="--c:${HC[tab]}"><div class="tin"><div><h1>${h1}</h1>${big}<p>${p}</p>${cta?`<div class="cta">${cta}</div>`:''}</div>${pic}</div></section>`}
function bilan(t){const cp=completion(),all=SET.length,h=Object.values(cp).reduce((a,b)=>a+b.h,0);
  const back=t.val30+t.sales,mx=Math.max(t.c30.lost,back,1);
  const best=allCards().filter(({info,o})=>info&&num(o?.qty)>0).sort((a,b)=>num(b.o.ebay)-num(a.o.ebay)).slice(0,12);
  return `${quick()}${best.length?`<div class="rowh"><h2>Tes plus belles cartes</h2><div class="arrows"><button data-scroll="-1" aria-label="Précédentes">‹</button><button data-scroll="1" aria-label="Suivantes">›</button></div></div>
   <div class="strip stg" id="best">${best.map(({id,info,o})=>tile({...info,id},info.b==='30C'?C:X)).join('')}</div>`:''}
  <div class="grid2 stg" style="margin-top:22px">${goalBlock()}${spendBlock(false)}</div>
  <div class="grid2 stg" style="margin-top:14px">${sellBlock(2)}${releaseBlock()}</div>
  <h2>Comment évolue ta collection</h2>${evoBlock(t)}<h2>Bilan par série</h2><div class="grid2 stg">
  <section class="card dlr"><h3>Règne Delta · scellé</h3>
   <div class="row"><span>Articles en stock</span><b>${t.dlr.n}</b></div>
   <div class="row"><span>Payé</span><b>${eur(t.dlr.inv)}</b></div>
   <div class="row"><span>Valeur marché</span><b>${eur(t.dlr.val)}</b></div>
   <div class="row"><span>Plus-value</span><b class="${cls(t.dlr.val-t.dlr.inv)}">${sgn(t.dlr.val-t.dlr.inv)}</b></div></section>
  <section class="card c30"><h3>30e Anniversaire</h3>
   <div class="row"><span>Scellé en stock (${t.c30.n}) · payé / valeur</span><b>${eur(t.c30.inv)} / ${eur(t.c30.val)}</b></div>
   <div class="blab"><span>Coût des ${t.c30.opened} produits ouverts</span><b>${eur(t.c30.lost)}</b></div><div class="bar"><i style="width:${t.c30.lost/mx*100}%;background:var(--red)"></i></div>
   <div class="blab"><span>Valeur du classeur + ventes</span><b>${eur(back)}</b></div><div class="bar"><i style="width:${back/mx*100}%;background:var(--gold)"></i></div>
   <div class="row"><span>Rentabilité des ouvertures</span><b class="${cls(back-t.c30.lost)}">${sgn(back-t.c30.lost)}</b></div>
   <div class="prog">${Object.entries(SECS).map(([k,l])=>`<div>${esc(l)}<b>${cp[k].h}/${cp[k].n}</b></div>`).join('')}<div>Total classeur<b>${h}/${all}</b></div></div></section>
  <section class="card"><h3>Et si tu n'avais rien ouvert ?</h3>
   ${(()=>{const a=t.actualPath,b=t.allSealed,mx2=Math.max(a,b,1),d=a-b;return `
   <div class="blab"><span>Aujourd'hui : scellé gardé + classeur 30e + ventes</span><b>${eur(a)}</b></div><div class="bar"><i style="width:${a/mx2*100}%;background:var(--gold)"></i></div>
   <div class="blab"><span>Si tout était resté scellé</span><b>${eur(b)}</b></div><div class="bar"><i style="width:${b/mx2*100}%;background:var(--em)"></i></div>
   <div class="row"><span>${d>=0?'Ouvrir t\'a fait gagner':'Ouvrir t\'a coûté'}</span><b class="${cls(d)}">${sgn(d)}</b></div>`})()}
   <p class="note">Valeurs de marché actuelles de tous les produits achetés, ouverts compris. Les cartes achetées à l'unité ne sont pas comptées.${t.noPrice?` ${t.noPrice} produit(s) sans prix ne sont pas comptés.`:''}</p></section>
  <section class="card"><h3>Cartes à l'unité</h3>
   <div class="row"><span>Cartes</span><b>${Object.values(S).reduce((a,s)=>a+num(s.qty),0)}</b></div>
   <div class="row"><span>Payé</span><b>${eur(t.spentS)}</b></div>
   <div class="row"><span>Valeur marché</span><b>${eur(t.valS)}</b></div>
   <div class="row"><span>Plus-value</span><b class="${cls(t.valS-t.spentS)}">${sgn(t.valS-t.spentS)}</b></div></section>
  </div>
  <h2>Prix du marché</h2><div class="card"><p style="margin:0"><b>${t.stale}</b> élément${t.stale>1?'s':''} sans prix ou avec un prix de plus de 7 jours (en rouge dans les listes).</p>
  <p class="note">Cartes : cote du marché français. Chaque semaine, Claude relève la médiane des ventes conclues en France (eBay.fr) pour les cartes qui valent quelque chose, et calcule l'écart entre le prix FR et le prix Cardmarket toutes langues. Chaque jour, l'appli suit le prix Cardmarket (TCGdex) corrigé de cet écart pour les autres cartes. Scellé : prix de revente réaliste estimé chaque semaine par Claude d'après les ventes FR sur eBay et Vinted. La source de chaque prix est indiquée ; un prix que tu mets à la main est gardé 14 jours.</p><div class="acts" style="margin-top:8px"><button class="btn sm" data-act="prices">Mettre à jour les prix maintenant</button></div></p></div>`}

/* ---------- Vignettes : photo perso si elle existe, sinon dessin du type de produit aux couleurs de la série ---------- */
const PAL={DLR:['#0c8a63','#05402f','#c9f2e2'],'30C':['#e9b021','#9a6806','#fff2c9'],AUT:['#7d8c86','#3c4843','#e4ebe8']};
function pack(x,y,w,h,c){const z=Math.max(3,w/8);let t='',b='';for(let i=0;i<=8;i++){const px=x+i*w/8;t+=`${px},${y+(i%2?z/2:0)} `;b=`${px},${y+h-(i%2?z/2:0)} `+b}
  return `<polygon points="${t}${b}" fill="${c[0]}"/><rect x="${x}" y="${y+h*.18}" width="${w}" height="${h*.12}" fill="${c[1]}" opacity=".55"/><circle cx="${x+w/2}" cy="${y+h*.58}" r="${w*.2}" fill="${c[2]}" opacity=".9"/><rect x="${x+w*.12}" y="${y+z}" width="${w*.1}" height="${h-2*z}" fill="#fff" opacity=".22"/>`}
function box(x,y,w,h,d,c,inner=''){return `<polygon points="${x},${y} ${x+d},${y-d} ${x+w+d},${y-d} ${x+w},${y}" fill="${c[2]}"/><polygon points="${x+w},${y} ${x+w+d},${y-d} ${x+w+d},${y+h-d} ${x+w},${y+h}" fill="${c[1]}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c[0]}"/>${inner}`}
function art(type,set){const c=PAL[set]||PAL.AUT;let s='';const t=type||'';
  if(/^Booster blister/.test(t))s=`<rect x="34" y="10" width="52" height="72" rx="4" fill="${c[2]}"/>`+pack(44,18,32,54,c);
  else if(/^Booster/.test(t))s=pack(42,10,36,66,c);
  else if(/Tripack/.test(t))s=`<rect x="14" y="8" width="92" height="74" rx="5" fill="${c[2]}"/>`+pack(22,22,24,48,c)+pack(48,16,24,48,c)+pack(74,22,24,48,c);
  else if(/Bundle/.test(t))s=box(18,30,76,48,12,c,`<rect x="24" y="36" width="64" height="8" fill="${c[2]}" opacity=".6"/>`)+pack(30,14,16,26,c)+pack(50,12,16,26,c)+pack(70,14,16,26,c);
  else if(/Display/.test(t)){let p='';for(let i=0;i<6;i++)p+=`<rect x="${21+i*12}" y="34" width="9" height="16" fill="${c[2]}"/><rect x="${21+i*12}" y="34" width="9" height="4" fill="#fff" opacity=".35"/>`;s=box(14,30,84,46,12,c,`<rect x="18" y="32" width="76" height="20" fill="${c[1]}"/>${p}`)}
  else if(/Dresseur/.test(t))s=box(20,22,70,56,14,c,`<rect x="20" y="22" width="70" height="14" fill="${c[1]}" opacity=".5"/><circle cx="55" cy="56" r="12" fill="${c[2]}"/><path d="M55 47 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="${c[1]}"/>`);
  else if(/Mini-tin/.test(t))s=`<rect x="30" y="18" width="60" height="60" rx="12" fill="${c[1]}"/><rect x="30" y="14" width="60" height="58" rx="12" fill="${c[0]}"/><circle cx="60" cy="43" r="14" fill="${c[2]}"/>`;
  else if(/Coffret|collection/i.test(t))s=box(14,22,80,56,12,c,`<rect x="22" y="30" width="38" height="40" rx="4" fill="${c[2]}"/><rect x="30" y="35" width="22" height="30" rx="2" fill="${c[1]}"/>`)+pack(68,30,18,36,c);
  else s=box(24,26,64,50,12,c);
  return `<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="84" rx="44" ry="4" fill="#000" opacity=".12"/>${s}</svg>`}
function cardArt(set){const c=PAL[set]||PAL.AUT;return `<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="84" rx="26" ry="3" fill="#000" opacity=".12"/><rect x="40" y="8" width="40" height="74" rx="4" fill="${c[1]}"/><rect x="44" y="12" width="32" height="66" rx="2" fill="${c[0]}"/><rect x="47" y="18" width="26" height="22" rx="1" fill="${c[2]}"/><rect x="47" y="46" width="26" height="3" fill="${c[2]}" opacity=".7"/><rect x="47" y="53" width="20" height="3" fill="${c[2]}" opacity=".5"/></svg>`}
const thumb=(o,fallback)=>o&&o.name&&PIMG[o.name]?`<img class="prod" src="${esc(PIMG[o.name])}" alt="" loading="lazy">`:o&&o.tcg&&IMG[o.tcg]&&!o.img?`<img src="${esc(IMG[o.tcg])}" alt="" loading="lazy">`:o&&typeof o.img==='string'&&okImg(o.img)?`<img src="${esc(/^https:\/\/assets\.tcgdex\.net\//.test(o.img)?o.img+'/low.webp':o.img)}" alt="" loading="lazy">`:fallback;
/* Images de secours des cartes (autres sources quand TCGdex n'a pas l'image française) et images des produits scellés */
let IMG={},PIMG={};const okImg=u=>typeof u==='string'&&/^https:\/\/(assets\.tcgdex\.net|images\.pokemontcg\.io|www\.pokepedia\.fr|cdn\.pokedexia\.com)\//.test(u);
for(const[f,set]of[['img-map.json',j=>{IMG=j}],['products.json',j=>{PIMG=j}]])fetch(f).then(r=>r.ok?r.json():null).then(j=>{if(!j)return;const o={};for(const k in j)if(okImg(j[k]))o[k]=j[k];set(o);render()}).catch(()=>{});
let offImg=null;const useOff=()=>{if(offImg===null)offImg=lsGet('pk_off')!=='0';return offImg};
/* Face d'une carte : ta photo, sinon une carte dessinée à la couleur de sa rareté (initiale du nom au centre) */
const HOLO=new Set(['R','DR','IR','SIR','FR','RGB','CC','PK']);
const RCOL={C:'#9aa3b2',R:'#2a75bb',DR:'#ee7a2f',IR:'#1f9e8f',SIR:'#e2558d',FR:'#5a6fd8',RGB:'#e0303a',CC:'#c99512',PK:'#f2b705'};
function face(c,o){const ini=(String(c.nm||'?').match(/[A-Za-zÀ-ÿ]/)||['?'])[0].toUpperCase();
  const gen=`<span class="gen" style="--rc:${RCOL[c.r]||'#4f86b8'}"><span class="gn">${esc(c.n)}</span><span class="ga"><i>${esc(ini)}</i></span><span class="gm">${esc(c.nm)}</span></span>`;
  if(!useOff())return gen;const alt=(c.tcg&&IMG[c.tcg])||altImg(c),src=c.img?c.img+'/low.webp':alt;if(!src)return gen;
  return `<span class="tph off">${gen}<img src="${esc(src)}" ${c.img&&alt?`data-alt="${esc(alt)}" `:''}alt="" loading="lazy" onerror="if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=''}else this.remove()"></span>`}
/* Image de secours (ancienne liste d'images du classeur 30e), quand TCGdex n'a pas encore l'image française */
function altImg(c){const m=META.img30&&META.img30.m,u=m&&m[c.id];return typeof u==='string'&&/^https:\/\/cdn\.pokedexia\.com\//.test(u)?u:''}
const mini=(c,o)=>`<span class="tile mini${num(o?.qty)>0?' own':''}"><span class="cf">${face(c,o)}</span></span>`;

let pst='stock';
function pcard(id,p,mode){const qy=num(p.qty),op=num(p.opened),tr=num(p.traded),pr=num(p.price),eb=num(p.ebay),n=mode==='stock'?qy:mode==='open'?op:tr,log=Array.isArray(p.tradeLog)?p.tradeLog:[];
  const pl=mode==='stock'&&eb?eb*qy-pr*qy:null;
  return `<article class="pc ${mode!=='stock'?'opened':''}"><button class="pimg s-${esc(p.set||'AUT')}" data-editp="${esc(id)}" aria-label="${photoMode?'Photo de ':'Modifier '}${esc(p.name)}">${thumb(p,art(p.type,p.set))}<span class="pq">×${n}</span>${mode==='open'?'<span class="ptag">Ouvert</span>':mode==='trade'?'<span class="ptag swap">Échangé</span>':p.from?'<span class="ptag swap">Échange</span>':''}</button>
   <div class="pb"><div class="pn">${esc(p.name)}</div><div class="pm">${esc(p.type||'')} · ${p.from?'coût':'acheté'} ${eur(pr)}</div>
   ${mode==='stock'?`<div class="pv"><b>${eb?eur(eb):'—'}</b>${pl!=null?`<span class="${cls(pl)}">${sgn(pl)}</span>`:''}</div><div class="pm">${priceTag(p)}</div>${p.from?`<div class="pm">Reçu contre ${esc(p.from)}</div>`:''}`:mode==='open'?`<div class="pv"><b class="neg">−${eur(pr*op)}</b><span class="pm">mis dans ${op} ouverture${op>1?'s':''}</span></div>`:`<div class="pv"><b>${eur(pr*tr)}</b><span class="pm">coût transféré</span></div>${log.map(l=>`<div class="pm">${esc(/^\d{4}-\d\d-\d\d$/.test(l.d||'')?fmtD(l.d):'')} : ×${num(l.q)} contre ${esc(l.got)}</div>`).join('')}`}
   <div class="pa">${mode==='stock'&&qy>0?`<button class="btn sm alt" data-open="${esc(id)}">Ouvrir 1</button><button class="btn sm alt" data-trade="${esc(id)}">Échanger</button>`:''}<button class="btn sm" data-editp="${esc(id)}">Modifier</button></div></div></article>`}
const photoChip=()=>'';
function scelle(){const all=Object.entries(P).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||''));
  const inMode=([,p])=>pst==='stock'?num(p.qty)>0:pst==='open'?num(p.opened)>0:num(p.traded)>0;
  const nS=all.filter(([,p])=>num(p.qty)>0).reduce((a,[,p])=>a+num(p.qty),0),nO=all.reduce((a,[,p])=>a+num(p.opened),0),nT=all.reduce((a,[,p])=>a+num(p.traded),0);
  const groups=['DLR','30C','AUT'].filter(k=>sec==='all'||sec===k).map(k=>{const l=all.filter(([,p])=>(p.set||'AUT')===k&&inMode([,p]));if(!l.length)return '';
    const v=pst==='stock'?l.reduce((a,[,p])=>a+num(p.ebay)*num(p.qty),0):l.reduce((a,[,p])=>a+num(p.price)*num(pst==='open'?p.opened:p.traded),0);
    return `<section class="sg"><h2 class="sh s-${k}"><span>${SERIES[k]}</span><small>${pst==='stock'?'valeur ':pst==='open'?'coût ':'coût transféré '}${eur(v)}</small></h2><div class="pgrid stg">${l.map(([id,p])=>pcard(id,p,pst)).join('')}</div></section>`}).join('');
  return `${pst==='stock'&&Object.values(P).some(p=>num(p.qty)>0)?`<div style="margin-bottom:18px">${sellBlock(3)}</div>`:''}<div class="tools" role="group" aria-label="Statut"><button class="chip" data-pst="stock" aria-pressed="${pst==='stock'}">Scellés en stock (${nS})</button><button class="chip" data-pst="open" aria-pressed="${pst==='open'}">Ouverts (${nO})</button><button class="chip" data-pst="trade" aria-pressed="${pst==='trade'}">Échangés (${nT})</button><button class="btn" data-act="addP">+ Ajouter un produit</button></div>
  <div class="tools">${['all','DLR','30C','AUT'].map(k=>`<button class="chip" data-sec="${k}" aria-pressed="${sec===k}">${k==='all'?'Toutes les séries':SERIES[k]}</button>`).join('')}${photoChip()}</div>
  ${groups||`<div class="empty">${pst==='stock'?'Aucun produit scellé ici. Ajoute tes boosters, coffrets et ETB avec leur prix d\'achat.':pst==='open'?'Aucun produit ouvert pour l\'instant.':'Aucun échange pour l\'instant. Touche « Échanger » sur un produit en stock.'}</div>`}
  <p class="note">Touche l'image d'un produit pour le modifier. En mode photo rapide, chaque appui sur un produit ouvre l'appareil photo ou ta galerie. Les produits reçus en échange ne comptent pas dans l'argent investi : seul le prix payé pour ce que tu as donné y reste.</p>`}

function classeur(){const ql=q.trim().toLowerCase();
  if(bnd!=='30C'&&!SETS[bnd])bnd='30C';
  const bins=[['30C','30e Anniversaire'],...Object.entries(SETS).sort((a,b)=>String(a[1].name||'').localeCompare(String(b[1].name||''))).map(([k,v])=>[k,String(v.name||'Extension')])];
  const list=binderCards(bnd),st=bnd==='30C'?C:X;
  const f=list.filter(c=>(bnd!=='30C'||sec==='all'||c.sec===sec)&&(own==='all'||(own==='wish'?!!st[c.id]?.wish&&!num(st[c.id]?.qty):(own==='have')===(num(st[c.id]?.qty)>0)))&&(!ql||c.nm.toLowerCase().includes(ql)||c.n.toLowerCase().includes(ql)));
  const have=list.filter(c=>num(st[c.id]?.qty)>0).length,shown=f.filter(c=>num(st[c.id]?.qty)>0),val=shown.reduce((a,c)=>a+num(st[c.id].qty)*num(st[c.id].ebay),0);
  const leaves=[];for(let i=0;i<f.length;i+=9)leaves.push(f.slice(i,i+9));
  return `<div class="tools">${bins.map(([k,l])=>`<button class="chip" data-bnd="${esc(k)}" aria-pressed="${bnd===k}">${esc(l)}</button>`).join('')}<button class="btn sm" data-act="addSet">Toutes les extensions</button>${bnd!=='30C'?'<button class="btn sm alt" data-act="editSet">Modifier la liste</button>':''}</div>
  ${bnd==='30C'?`<div class="tools">${['all','main','pika','sec','cc'].map(k=>`<button class="chip" data-sec="${k}" aria-pressed="${sec===k}">${k==='all'?'Toutes':SECS[k]}</button>`).join('')}</div>`:''}
  <div class="tools">${[['all','Toutes'],['have','Possédées'],['miss','Manquantes'],['wish','Souhaits']].map(([k,l])=>`<button class="chip" data-own="${k}" aria-pressed="${own===k}">${l}</button>`).join('')}
  <input class="search" id="q" type="search" placeholder="Chercher un nom ou un n°" value="${esc(q)}" aria-label="Chercher">
  <button class="chip" id="fast" aria-pressed="${fast}">Saisie rapide : un appui = +1</button>${photoChip()}<button class="btn sm" data-act="scan">Scanner des cartes</button></div>
  <div id="bnda"><p class="note"><b>${have}/${list.length} possédées · ${shown.length} affichée${shown.length>1?'s':''} · valeur ${eur(val)}</b> · ${photoMode?'mode photo : touche une carte pour lui donner ta photo':fast?'saisie rapide active : chaque appui ajoute un exemplaire':'touche une carte pour la quantité, le prix, la liste de souhaits et son historique'} · prix en rouge s'il date de plus de 7 jours</p>
  ${list.length?(f.length?`<div class="binder stg">${leaves.map((l,i)=>`<section class="leaf"><div class="tiles">${l.map(c=>tile(c,st)).join('')}</div><span class="pgno">Page ${i+1}</span></section>`).join('')}</div>`:'<div class="empty">Aucune carte ne correspond.</div>'):'<div class="empty">Cette extension n\'a pas encore de liste de cartes. Touche « Modifier la liste » ou remplis-la.</div>'}</div>`}
function tile(c,st){const o=st[c.id],qy=num(o?.qty),holo=qy>0&&HOLO.has(c.r);
  return `<button class="tile${qy?' own':''}" data-card="${esc(c.id)}" aria-label="${esc(c.nm+' '+c.n+(qy?', '+qy+' exemplaire'+(qy>1?'s':''):', manquante'))}"><span class="cf">${face(c,o)}${holo?'<span class="shine"></span>':''}${qy&&num(o?.ebay)?`<span class="pz">${/eBay/.test(o.src||'')?'🇫🇷 ':''}${eur(num(o.ebay))}</span>`:''}</span>${o?.wish&&!qy?'<span class="wh" title="Dans tes souhaits">♥</span>':''}${qy>1?`<span class="x">×${qy}</span>`:''}
   <span class="cap"><span class="nm">${esc(c.nm)}</span><span class="rt">${esc(RL[c.r]||c.r)}</span>${num(o?.ebay)?`<span class="pr${age(o.ebayDate)>7?' old':''}">${eur(num(o.ebay))}</span>`:''}</span></button>`}

function dupRows(){const r=[];
  for(const[id,c]of Object.entries(C)){const b=BYID[id];if(b&&num(c.qty)>1)r.push({k:'c',id,nm:b.nm,n:b.n,o:c})}
  for(const[id,c]of Object.entries(X)){const b=XI[id];if(b&&num(c.qty)>1)r.push({k:'c',id,nm:b.nm,n:b.n+' · '+b.set,o:c})}
  for(const[id,s]of Object.entries(S))if(num(s.qty)>1)r.push({k:'s',id,nm:s.name,n:s.num||'',o:s});
  return r.sort((a,b)=>num(b.o.ebay)-num(a.o.ebay))}
const STAT={'':'À garder',vendre:'À vendre',echanger:'À échanger'};
function doubles(){const r=dupRows(),tot=r.reduce((a,x)=>a+(num(x.o.qty)-1)*num(x.o.ebay),0),n=r.reduce((a,x)=>a+num(x.o.qty)-1,0);
  return `<h2>${n} double${n>1?'s':''} · ${eur(tot)}</h2><p class="note">On garde un exemplaire de chaque carte dans le classeur ; le reste compte comme double.</p>
  <div class="list stg">${r.length?r.map(x=>`<div class="item ${x.k==='c'?'c30':'oth'}"><div><div class="t">${esc(x.nm)} <span class="m">${esc(x.n)}</span></div><div class="m">×${num(x.o.qty)-1} en double · ${priceTag(x.o)}${num(x.o.soldQty)?` · vendu : ${num(x.o.soldQty)} (${eur(num(x.o.soldTotal))})`:''}</div></div>
   <div class="acts"><select data-stat="${x.k}:${esc(x.id)}" aria-label="Statut" style="width:auto">${Object.entries(STAT).map(([k,l])=>`<option value="${k}"${(x.o.dup||'')===k?' selected':''}>${l}</option>`).join('')}</select>${x.k==='c'?`<button class="btn sm alt" data-listing="c:${esc(x.id)}">Annonce</button>`:''}<button class="btn sm" data-sell="${x.k}:${esc(x.id)}">Vendu…</button></div></div>`).join(''):'<div class="empty">Pas encore de doublon. Ils apparaissent dès qu\'une carte est à ×2.</div>'}</div>${salesBlock(totals())}`}

function unite(){const l=Object.entries(S).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||''));
  return `<div class="tools"><button class="btn" data-act="addS">+ Ajouter une carte</button>${photoChip()}</div>${l.length?`<div class="pgrid stg">${l.map(([id,s])=>{const pl=num(s.ebay)*num(s.qty)-num(s.paid);return `<article class="pc"><button class="pimg s-AUT" data-edits="${esc(id)}" aria-label="Modifier ${esc(s.name)}">${thumb(s,cardArt('AUT'))}<span class="pq">×${num(s.qty)}</span></button>
   <div class="pb"><div class="pn">${esc(s.name)} <span class="pm">${esc(s.num||'')}</span></div><div class="pm">${esc(s.serie||'')}${s.rarity?' · '+esc(s.rarity):''} · payé ${eur(num(s.paid))}</div>
   <div class="pv"><b>${s.ebay?eur(num(s.ebay)):'—'}</b>${s.ebay?`<span class="${cls(pl)}">${sgn(pl)}</span>`:''}</div><div class="pm">${priceTag(s)}</div>
   <div class="pa"><button class="btn sm" data-edits="${esc(id)}">Modifier</button></div></div></article>`}).join('')}</div>`:'<div class="empty">Ajoute ici les cartes achetées à l\'unité (Mélo 202/197, promo Feunnec…).</div>'}`}

/* ---------- Historique, alertes, souhaits, stats, export ---------- */
const hist=()=>Object.values(H).filter(h=>h&&/^\d{4}-\d\d-\d\d$/.test(h.d||'')).sort((a,b)=>a.d<b.d?-1:1);
function lineChart(pts,h=170){if(pts.length<2)return '';
  const W=640,pl=62,pr=12,pt=12,pb=26,ys=pts.map(p=>p.y);let mn=Math.min(...ys),mx=Math.max(...ys);if(mx-mn<1e-9){mx+=1;mn=Math.max(0,mn-1)}
  const Xp=i=>pl+i*(W-pl-pr)/(pts.length-1),Yp=v=>pt+(1-(v-mn)/(mx-mn))*(h-pt-pb),d=pts.map((p,i)=>(i?'L':'M')+Xp(i).toFixed(1)+' '+Yp(p.y).toFixed(1)).join('');
  const last=pts[pts.length-1],up=last.y>=pts[0].y,col=up?'var(--pos)':'var(--red)';
  return `<svg class="chart" viewBox="0 0 ${W} ${h}" role="img" aria-label="Évolution de ${esc(eur(pts[0].y))} à ${esc(eur(last.y))}">
   <line x1="${pl}" x2="${W-pr}" y1="${Yp(mx)}" y2="${Yp(mx)}" stroke="var(--line)"/><line x1="${pl}" x2="${W-pr}" y1="${Yp(mn)}" y2="${Yp(mn)}" stroke="var(--line)"/>
   <text x="${pl-8}" y="${Yp(mx)+4}" text-anchor="end">${esc(eur0(mx))}</text><text x="${pl-8}" y="${Yp(mn)+4}" text-anchor="end">${esc(eur0(mn))}</text>
   <path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
   ${pts.map((p,i)=>`<circle cx="${Xp(i)}" cy="${Yp(p.y)}" r="${pts.length>40?2:4}" fill="${col}"><title>${esc(fmtD(p.x)+' : '+eur(p.y))}</title></circle>`).join('')}
   <text x="${pl}" y="${h-6}">${esc(fmtD(pts[0].x))}</text><text x="${W-pr}" y="${h-6}" text-anchor="end">${esc(fmtD(last.x))}</text></svg>`}
function refSnap(){const hs=hist().filter(h=>h.d<today());if(!hs.length)return null;const lim=new Date(Date.now()-6*864e5).toISOString().slice(0,10),old=hs.filter(h=>h.d<=lim);return old.length?old[old.length-1]:hs[0]}
function moves(){const r=refSnap();if(!r)return{r:null,l:[]};const l=[];
  const add=(k,id,nm,sub,cur,qy)=>{const o=num(r[k]&&r[k][id]);if(!o||!cur)return;const d=cur-o,p=d/o;if(Math.abs(p)>=.2&&Math.abs(d)>=.5)l.push({nm,sub,o,cur,d,p,w:Math.abs(d)*Math.max(1,qy)})};
  allCards().forEach(({id,info,o})=>{if(info&&o&&(num(o.qty)>0||o.wish))add('c',id,info.nm,info.n+' · '+info.set+(num(o.qty)?'':' · souhait'),num(o.ebay),num(o.qty))});
  for(const[id,p]of Object.entries(P))if(num(p.qty)>0)add('p',id,p.name,'Scellé',num(p.ebay),num(p.qty));
  for(const[id,x]of Object.entries(S))if(num(x.qty)>0)add('s',id,x.name,x.num||'',num(x.ebay),num(x.qty));
  return{r,l:l.sort((a,b)=>b.w-a.w)}}
function evoBlock(t){const hs=hist(),pts=hs.map(h=>({x:h.d,y:num(h.value)}));const{r,l}=moves();const dv=r?t.value-num(r.value):0;
  return `<div class="grid2 stg"><section class="card"><h3>Valeur de la collection</h3>${pts.length>=2?lineChart(pts):`<p class="note">La courbe se trace toute seule : un relevé est gardé chaque jour où tu ouvres l'appli et à chaque mise à jour des prix. Il en faut deux pour dessiner la ligne${pts.length?' (premier relevé le '+esc(fmtD(pts[0].x))+')':''}.</p>`}
   ${r?`<div class="row"><span>Depuis le ${esc(fmtD(r.d))}</span><b class="${cls(dv)}">${sgn(dv)}</b></div>`:''}</section>
  <section class="card"><h3>Alertes de prix</h3>${r?(l.length?l.slice(0,8).map(m=>`<div class="mv"><div><b style="text-align:left">${esc(m.nm)}</b><div class="m">${esc(m.sub)} · ${eur(m.o)} → ${eur(m.cur)}</div></div><b class="${cls(m.d)}">${pct(m.p)}<br><span class="m">${sgn(m.d)}</span></b></div>`).join(''):`<p class="note">Aucune variation de plus de 20 % depuis le ${esc(fmtD(r.d))}.</p>`)+`<p class="note">Variations d'au moins 20 % (et 0,50 €) depuis le relevé du ${esc(fmtD(r.d))}, cartes possédées, souhaits et scellé.</p>`:'<p class="note">Les alertes apparaîtront après le prochain relevé de prix : chaque carte ou produit qui bouge de plus de 20 % sera listé ici.</p>'}</section></div>`}
function histBlock(k,id){const pts=hist().filter(h=>num(h[k]&&h[k][id])).map(h=>({x:h.d,y:num(h[k][id])}));if(pts.length<2)return pts.length?`<p class="note">Historique : ${eur(pts[0].y)} le ${esc(fmtD(pts[0].x))}.</p>`:'';
  const d=pts[pts.length-1].y-pts[0].y;return `<div class="card" style="padding:10px 12px;margin:8px 0"><div class="blab"><span>Historique du prix</span><b class="${cls(d)}">${sgn(d)} depuis le ${esc(fmtD(pts[0].x))}</b></div>${lineChart(pts,130)}</div>`}
let snapT=0;
function queueSnap(){if(loaded!==ALL||!db)return;clearTimeout(snapT);snapT=setTimeout(()=>{if(document.querySelector('.sheetbg'))return queueSnap();
  const t=totals(),c={},pp={},ss={};allCards().forEach(({id,info,o})=>{if(info&&o&&num(o.ebay))c[id]=num(o.ebay)});
  for(const[id,o]of Object.entries(P))if(num(o.ebay))pp[id]=num(o.ebay);for(const[id,o]of Object.entries(S))if(num(o.ebay))ss[id]=num(o.ebay);
  const n={d:today(),value:Math.round(t.value*100)/100,invest:Math.round(t.invest*100)/100,c,p:pp,s:ss},o=H[n.d];
  if(o&&JSON.stringify([num(o.value),o.c,o.p,o.s])===JSON.stringify([n.value,n.c,n.p,n.s]))return;H[n.d]=n;save('history/'+n.d,n)},4000)}
function souhaits(){const rows=allCards().filter(({info,o})=>info&&!num(o?.qty)&&(o?.wish||wishAll)).map(x=>({...x,pu:num(x.o?.ebay)})).sort((a,b)=>(b.pu-a.pu)||(a.info.n<b.info.n?-1:1));
  const tot=rows.reduce((a,x)=>a+x.pu,0),np=rows.filter(x=>!x.pu).length;
  return `<div class="tools"><button class="chip" data-act="wishAll" aria-pressed="${wishAll}">Montrer toutes les cartes manquantes</button></div>
  <h2>${rows.length} carte${rows.length>1?'s':''} à trouver · budget ${eur(tot)}</h2>
  <p class="note">${wishAll?'Toutes les cartes qui te manquent dans tes classeurs.':'Ta liste de souhaits. Ajoute une carte avec le ♥ dans sa fiche (onglet Classeurs).'} Claude met à jour le prix des souhaits chaque semaine${np?` ; ${np} carte${np>1?'s':''} sans prix pour l'instant, non comptée${np>1?'s':''} dans le budget`:''}.</p>
  <div class="list stg">${rows.length?rows.slice(0,200).map(({id,info,o,pu})=>`<div class="item c30"><div class="wl">${mini(info,o)}<div><div class="t">${esc(info.nm)} <span class="m">${esc(info.n)}</span></div><div class="m">${esc(info.set)} · ${esc(info.rl||'')}${o?.wish?' · ♥':''}</div><div class="m">${pu?priceTag(o):'<span class="price">pas encore de prix</span>'}</div></div><b>${pu?eur(pu):'—'}</b></div>
   <div class="acts"><button class="btn sm" data-got="${esc(id)}">Je l'ai !</button>${o?.wish?`<button class="btn sm alt" data-unwish="${esc(id)}">Retirer ♥</button>`:''}</div></div>`).join(''):`<div class="empty">${wishAll?'Tu as toutes les cartes de tes classeurs !':'Aucun souhait pour l\'instant. Ouvre une carte manquante dans Classeurs et coche « Dans ma liste de souhaits ».'}</div>`}</div>`}
function stats(){const own=allCards().filter(({info,o})=>info&&num(o?.qty)>0).map(x=>({...x,qy:num(x.o.qty),pu:num(x.o.ebay)}));
  const top=[...own].sort((a,b)=>b.pu-a.pu).slice(0,10),byR={};own.forEach(x=>{const k=x.info.rl||'Autre';(byR[k]=byR[k]||{n:0,v:0});byR[k].n+=x.qy;byR[k].v+=x.qy*x.pu});
  const rr=Object.entries(byR).sort((a,b)=>b[1].v-a[1].v),mxv=Math.max(1e-9,...rr.map(r=>r[1].v));
  const bins=[['30C','30e Anniversaire'],...Object.entries(SETS).map(([k,v])=>[k,String(v.name||'Extension')])].map(([k,l])=>{const li=binderCards(k),st=k==='30C'?C:X,h=li.filter(c=>num(st[c.id]?.qty)>0);return{l,h:h.length,n:li.length,v:h.reduce((a,c)=>a+num(st[c.id].qty)*num(st[c.id].ebay),0)}});
  const pl=Object.values(P).filter(p=>num(p.qty)>0&&num(p.ebay)).map(p=>({nm:p.name,d:(num(p.ebay)-num(p.price))*num(p.qty),q:num(p.qty)})).concat(Object.values(S).filter(x=>num(x.qty)>0&&num(x.ebay)).map(x=>({nm:x.name+' '+(x.num||''),d:num(x.ebay)*num(x.qty)-num(x.paid),q:num(x.qty)}))).sort((a,b)=>b.d-a.d);
  const nCards=own.reduce((a,x)=>a+x.qy,0);
  return `<div class="tools"><button class="btn" data-act="csv">Exporter ma collection (tableur CSV)</button></div><div style="margin-bottom:16px">${spendBlock(true)}</div>
  <div class="grid2 stg"><section class="card c30"><h3>Top 10 de tes cartes</h3>${top.length?top.map((x,i)=>`<div class="rk"><span class="n">${i+1}</span>${mini(x.info,x.o)}<div><div>${esc(x.info.nm)}</div><div class="m">${esc(x.info.n)} · ${esc(x.info.set)}${x.qy>1?' · ×'+x.qy:''}</div></div><b>${x.pu?eur(x.pu):'—'}</b></div>`).join(''):'<p class="note">Aucune carte pour l\'instant.</p>'}</section>
  <section class="card"><h3>Valeur par rareté</h3><p class="note">${nCards} cartes possédées</p>${rr.map(([k,v])=>`<div class="hb"><span>${esc(k)} <span class="m" style="color:var(--mute)">×${v.n}</span></span><div class="bar"><i style="width:${v.v/mxv*100}%;background:var(--gold)"></i></div><b>${eur(v.v)}</b></div>`).join('')||'<p class="note">—</p>'}</section>
  <section class="card"><h3>Tes classeurs</h3>${bins.map(b=>`<div class="blab"><span>${esc(b.l)} · ${b.h}/${b.n}</span><b>${eur(b.v)}</b></div><div class="bar"><i style="width:${b.n?b.h/b.n*100:0}%;background:var(--em)"></i></div>`).join('')}</section>
  <section class="card"><h3>Plus-values (scellé et cartes à l'unité)</h3>${pl.length?pl.slice(0,8).map(x=>`<div class="row"><span>${esc(x.nm)}${x.q>1?' ×'+x.q:''}</span><b class="${cls(x.d)}">${sgn(x.d)}</b></div>`).join(''):'<p class="note">Pas encore de prix de marché.</p>'}</section></div>`}
async function exportCSV(){if(!dl){toast('Export indisponible ici');return}
  const q=v=>{const x=String(v??'');return /[;"\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x},nf=v=>String(Math.round(num(v)*100)/100).replace('.',','),L=[['Type','Série / classeur','Numéro','Nom','Rareté / type','Quantité','Prix unitaire marché (€)','Valeur (€)','Payé (€)','Source du prix','Date du prix','Souhait'].join(';')];
  allCards().forEach(({info,o})=>{if(info&&o&&(num(o.qty)>0||o.wish))L.push(['Carte',info.set,info.n,info.nm,info.rl,num(o.qty),nf(o.ebay),nf(num(o.qty)*num(o.ebay)),'',o.src||'',o.ebayDate||'',o.wish?'oui':''].map(q).join(';'))});
  for(const p of Object.values(P))if(num(p.qty)||num(p.opened)||num(p.traded))L.push(['Scellé'+(num(p.qty)?'':num(p.opened)?' (ouvert)':' (échangé)'),SERIES[p.set]||'','',p.name,p.type,num(p.qty),nf(p.ebay),nf(num(p.qty)*num(p.ebay)),nf(num(p.price)*(num(p.qty)+num(p.opened))),p.src||'',p.ebayDate||'',''].map(q).join(';'));
  for(const x of Object.values(S))L.push(['Carte à l\'unité',x.serie,x.num,x.name,x.rarity,num(x.qty),nf(x.ebay),nf(num(x.qty)*num(x.ebay)),nf(x.paid),x.src||'',x.ebayDate||'',''].map(q).join(';'));
  try{await dl.save({filename:'collection-pokemon-'+today()+'.csv',data:'﻿'+L.join('\r\n')});toast('Fichier prêt')}catch(e){if(e&&e.code!=='declined')toast('Export impossible ('+(e&&e.code||'erreur')+')')}}


/* ================= Nouveautés ================= */
/* ---------- Objectif : les 191 cartes du 30e, avec badges ---------- */
const MILES=[[10,'Premiers pas'],[25,'Collectionneur'],[50,'À mi-chemin'],[75,'Expert'],[100,'Maître du 30e']];
function goalState(){const h=SET.filter(c=>num(C[c.id]?.qty)>0).length,p=h/SET.length*100;let m=0;MILES.forEach(([v],i)=>{if(p>=v)m=i+1});return{h,n:SET.length,p,m}}
function goalBlock(){const g=goalState();
  return `<section class="card goal"><h3>Objectif : les ${g.n} cartes du 30e</h3>
   <div class="gbar"><i style="width:${g.p.toFixed(1)}%"></i></div>
   <div class="blab"><span><b>${g.h}</b> / ${g.n} cartes</span><b>${Math.floor(g.p)} %</b></div>
   <div class="badges">${MILES.map(([v,l],i)=>`<div class="badge${i<g.m?' on':''}"><em>${v===100?'★':v+'%'}</em><span>${esc(l)}</span></div>`).join('')}</div>
   <p class="note">${g.m<MILES.length?`Encore ${Math.max(0,Math.ceil(MILES[g.m][0]/100*g.n)-g.h)} carte${Math.ceil(MILES[g.m][0]/100*g.n)-g.h>1?'s':''} pour le badge « ${esc(MILES[g.m][1])} ».`:'Extension complète, bravo !'}</p></section>`}
let goalChecked=false;
function checkGoal(){if(loaded!==ALL||!db)return;const g=goalState(),rec=META.goals,last=num(rec&&rec.last);
  if(!rec){if(!goalChecked){goalChecked=true;save('meta/goals',{last:g.m})}return}
  if(g.m>last){save('meta/goals',{last:g.m});META.goals={last:g.m};celebrate(MILES[g.m-1][1])}}
function celebrate(name){sfx('badge');const d=document.createElement('div');d.className='celebr';d.innerHTML=`<div><em>★</em><b>Nouveau badge !</b><span>${esc(name)}</span></div>`;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}

/* ---------- Journal des dépenses (budget mensuel modifiable) ---------- */
const MONTHS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
function spendByMonth(){const m={};let undated=0;
  for(const p of Object.values(P)){if(p.from)continue;const amt=num(p.price)*(num(p.qty)+num(p.opened)+num(p.traded));if(!amt)continue;const k=String(p.date||'').slice(0,7);if(/^\d{4}-\d\d$/.test(k))m[k]=(m[k]||0)+amt;else undated+=amt}
  for(const s of Object.values(S)){const amt=num(s.paid);if(!amt)continue;const k=String(s.date||'').slice(0,7);if(/^\d{4}-\d\d$/.test(k))m[k]=(m[k]||0)+amt;else undated+=amt}
  return{m,undated}}
const budget=()=>num(META.settings&&META.settings.budget)||400;
function lastMonths(n){const r=[],d=new Date();d.setDate(1);for(let i=n-1;i>=0;i--){const x=new Date(d.getFullYear(),d.getMonth()-i,1);r.push(x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0'))}return r}
function spendBlock(full){const{m,undated}=spendByMonth(),B=budget(),ks=lastMonths(full?6:1),cur=ks[ks.length-1],v=m[cur]||0,mx=Math.max(B,...ks.map(k=>m[k]||0),1);
  const head=`<h3>Dépenses de ${MONTHS[+cur.slice(5)-1]}</h3><div class="blab"><span>${eur(v)} dépensés</span><b class="${v>B?'neg':''}">budget ${eur(B)}</b></div><div class="bar"><i style="width:${Math.min(100,v/B*100)}%;background:${v>B?'var(--red)':'var(--blue)'}"></i></div>
   <p class="note">${v>B?`Tu as dépassé ton budget de ${eur(v-B)} ce mois-ci.`:`Il te reste ${eur(B-v)} ce mois-ci.`}</p>`;
  if(!full)return `<section class="card">${head}</section>`;
  return `<section class="card">${head}
   <div class="months">${ks.map(k=>`<div class="mo"><div class="mb"><i style="height:${(m[k]||0)/mx*100}%;background:${(m[k]||0)>B?'var(--red)':'var(--blue)'}"></i><s style="bottom:${B/mx*100}%"></s></div><b>${eur0(m[k]||0)}</b><span>${MONTHS[+k.slice(5)-1]}</span></div>`).join('')}</div>
   <div class="form" style="grid-template-columns:minmax(0,1fr) auto;align-items:end"><label>Budget par mois (€)<input name="budget" type="number" min="0" step="10" inputmode="decimal" value="${B}"></label><button class="btn" data-act="budget">Enregistrer</button></div>
   <p class="note">Le trait gris est ton budget. Les produits reçus en échange ne comptent pas.${undated?` ${eur(undated)} d'achats sans date ne sont pas comptés dans les mois.`:''}</p></section>`}

/* ---------- Moment de vendre : le scellé qui a le plus pris de valeur ---------- */
function sellMoments(){const hs=hist(),lim=new Date(Date.now()-30*864e5).toISOString().slice(0,10),old=hs.filter(h=>h.d>=lim)[0];
  return Object.entries(P).filter(([,p])=>num(p.qty)>0&&num(p.ebay)&&num(p.price)).map(([id,p])=>{const g=(num(p.ebay)-num(p.price))/num(p.price),o=num(old&&old.p&&old.p[id]);return{id,p,g,d:num(p.ebay)-num(p.price),tr:o?(num(p.ebay)-o)/o:null}}).sort((a,b)=>b.g-a.g)}
function sellBlock(n){const l=sellMoments().slice(0,n);
  return `<section class="card"><h3>Moment de vendre ?</h3>${l.length?l.map(x=>`<div class="mv"><div><b style="text-align:left">${esc(x.p.name)}</b><div class="m">payé ${eur(num(x.p.price))} · vaut ${eur(num(x.p.ebay))}${x.tr!=null?` · ${pct(x.tr)} sur 30 j`:''}</div></div><b class="${cls(x.d)}">${pct(x.g)}<br><span class="m">${sgn(x.d)}</span></b></div>`).join(''):'<p class="note">Pas encore de scellé avec un prix.</p>'}
   <p class="note">Classé par plus-value depuis l'achat. Au-dessus de +30 %, ça vaut le coup de regarder les annonces.</p></section>`}

/* ---------- Calendrier des sorties (rempli par Claude) ---------- */
function releaseBlock(){const it=(META.releases&&Array.isArray(META.releases.items)?META.releases.items:[]).filter(x=>x&&x.d>=today()).sort((a,b)=>a.d<b.d?-1:1).slice(0,5);
  return `<section class="card"><h3>Prochaines sorties</h3>${it.length?it.map(x=>{const dd=new Date(x.d+'T12:00:00'),j=Math.round((dd-new Date(today()+'T12:00:00'))/864e5);return `<div class="rel"><div class="cal"><b>${dd.getDate()}</b><span>${MONTHS[dd.getMonth()]}</span></div><div><b>${esc(x.name)}</b><div class="m">${esc(x.type||'')}${x.note?' · '+esc(x.note):''}</div></div><span class="m">${j<=0?'aujourd\'hui':'J-'+j}</span></div>`}).join(''):'<p class="note">Aucune sortie à venir enregistrée. Demande à Claude de mettre le calendrier à jour.</p>'}
   ${META.releases&&META.releases.date?`<p class="note">Calendrier mis à jour le ${esc(fmtD(META.releases.date))} par Claude.</p>`:''}</section>`}

/* ---------- Journal des ventes ---------- */
let SA={};
function salesBlock(t){const l=Object.values(SA).filter(s=>s&&s.d).sort((a,b)=>a.d<b.d?1:-1),tot=l.reduce((a,s)=>a+num(s.price),0),before=Math.max(0,t.sales-tot);
  return `<h2>Tes ventes · ${eur(t.sales)}</h2><div class="list stg">${l.map(s=>`<div class="item oth"><div><div class="t">${esc(s.name)}</div><div class="m">vendue le ${esc(fmtD(s.d))}${s.where?' sur '+esc(s.where):''}</div></div><b>${eur(num(s.price))}</b></div>`).join('')}
   ${before>0.005?`<div class="item oth"><div><div class="t">Ventes enregistrées avant le journal</div><div class="m">ex. Sulfura 130/128</div></div><b>${eur(before)}</b></div>`:''}
   ${!l.length&&before<=0.005?'<div class="empty">Aucune vente pour l\'instant. Touche « Vendue… » dans la fiche d\'une carte.</div>':''}</div>`}

/* ---------- Annonce prête à copier pour Vinted ou eBay ---------- */
function listing(kind,id){let title,desc,price,vt,et;
  if(kind==='p'){const p=P[id];if(!p)return;price=num(p.ebay);vt=`${p.name} – Neuf scellé – FR`;et=`Pokémon ${p.name} Neuf Scellé FR`;
    desc=`${p.name}, en français, neuf et scellé d'origine (blister intact).\nJamais ouvert, stocké à l'abri de la lumière et de l'humidité.\n\nEnvoi soigné : produit protégé par du papier bulle dans un carton, en colis suivi.\nN'hésite pas à me poser des questions ou à demander plus de photos.`}
  else{const b=cardInfo(id),o=getCard(id)||{};if(!b)return;price=num(o.ebay);vt=`Carte Pokémon ${b.nm} ${b.n} – ${b.set} – FR`;et=`Carte Pokémon ${b.nm} ${b.n} ${b.rl||''} ${b.set} FR`;
    desc=`Carte Pokémon ${b.nm} ${b.n}, ${b.rl||''}, extension ${b.set}, en français.\nÉtat : quasi neuve (Near Mint), sortie de booster et mise directement sous protection.\n\nEnvoi sous sleeve + toploader, dans une enveloppe rigide en lettre suivie.\nN'hésite pas à demander plus de photos.`}
  const pr=Math.max(1,Math.round(price)),low=Math.max(1,Math.round(price*.88));let plat='vinted';
  const body=()=>{const t=plat==='vinted'?vt:et.slice(0,80);return `<label class="full">Titre${plat==='ebay'?` (${t.length}/80)`:''}<textarea rows="2" readonly data-copy>${esc(t)}</textarea></label><button class="btn sm alt" data-cp="0">Copier le titre</button>
    <label class="full">Description<textarea rows="7" readonly data-copy>${esc(desc)}</textarea></label><button class="btn sm alt" data-cp="1">Copier la description</button>
    <div class="row"><span>Prix conseillé</span><b>${eur(pr)}</b></div><div class="row"><span>Prix plancher si on te fait une offre</span><b>${eur(low)}</b></div>
    <p class="note">${plat==='vinted'?'Sur Vinted, c\'est l\'acheteur qui paie les frais de protection : tu touches le prix affiché.':'Sur eBay, coche « Offre directe » et mets le prix plancher en acceptation automatique.'}${price?'':' Pas encore de prix de marché : demande à Claude de le mettre à jour.'}</p>`};
  sheet(`<h3>Annonce prête à copier</h3><div class="tools"><button class="chip" data-plat="vinted" aria-pressed="true">Vinted</button><button class="chip" data-plat="ebay" aria-pressed="false">eBay</button></div><div class="lst">${body()}</div>
   <div class="acts"><button class="btn alt" data-close>Fermer</button></div>`,(el)=>{
   el.addEventListener('click',async e=>{const pb=e.target.closest('[data-plat]');if(pb){plat=pb.dataset.plat;el.querySelectorAll('[data-plat]').forEach(x=>x.setAttribute('aria-pressed',x===pb));el.querySelector('.lst').innerHTML=body();return}
     const cp=e.target.closest('[data-cp]');if(cp){const ta=el.querySelectorAll('[data-copy]')[+cp.dataset.cp];try{await navigator.clipboard.writeText(ta.value);toast('Copié')}catch(x){ta.select();toast('Sélectionné : fais Copier')}}})},'wide2')}

/* ---------- Ouverture guidée : tu tapes les numéros tirés, ils vont dans le classeur ---------- */
function binderOptions(sel){return [['30C','30e Anniversaire'],...Object.entries(SETS).map(([k,v])=>[k,String(v.name||'Extension')])].map(([k,l])=>`<option value="${esc(k)}"${k===sel?' selected':''}>${esc(l)}</option>`).join('')}
function findCards(list,tok){const t=String(tok).trim().toUpperCase();if(!t)return[];const nz=s=>s.replace(/^0+(?=\d)/,'');
  const ex=list.filter(c=>c.n.toUpperCase()===t);if(ex.length)return ex;
  if(/^\d+$/.test(t))return list.filter(c=>nz(c.n.split('/')[0])===nz(t));
  return list.filter(c=>c.nm.toUpperCase().includes(t)||c.n.toUpperCase().startsWith(t))}
function pullSheet(pid){const p=P[pid];let bk=p&&p.set==='DLR'?(Object.keys(SETS).find(k=>/delta/i.test(String(SETS[k].name)))||'30C'):'30C';let picked=[];
  sheet(`<h3>Qu'as-tu tiré ?</h3><p class="note">${p?esc(p.name)+' · ':''}tape les numéros des cartes séparés par des virgules (ex. 149, 53, 12), ou cherche un nom</p>
  <div class="form"><label class="full">Classeur<select name="bk">${binderOptions(bk)}</select></label><label class="full">Numéros ou nom<input name="nums" placeholder="149, 53, 12 ou Pikachu" autocomplete="off" enterkeyhint="done"></label></div>
  <div class="sug" id="sug"></div><div class="picked" id="pk"></div><p class="note" id="pv"></p>
  <div class="acts"><button class="btn" data-ok>Ranger dans le classeur</button><button class="btn alt" data-close>Plus tard</button></div>`,(el,close)=>{
   const inp=el.querySelector('[name=nums]'),sug=el.querySelector('#sug'),pk=el.querySelector('#pk'),pv=el.querySelector('#pv');
   const list=()=>binderCards(bk),st=()=>bk==='30C'?C:X;
   const drawP=()=>{const s=st(),v=picked.reduce((a,id)=>a+num(s[id]?.ebay),0),paid=p?num(p.price):0;
     pk.innerHTML=picked.map((id,i)=>{const c=list().find(x=>x.id===id);return c?`<button type="button" class="pchip" data-rmp="${i}">${esc(c.n)} ${esc(c.nm)} ×</button>`:''}).join('');
     pv.innerHTML=picked.length?`${picked.length} carte${picked.length>1?'s':''} · valeur ${eur(v)}${paid?` pour ${eur(paid)} payé : <b class="${cls(v-paid)}">${sgn(v-paid)}</b>`:''}`:''};
   const add=id=>{picked.push(id);sfx('pop');drawP()};
   const parse=final=>{const parts=inp.value.split(/[,;\s]+/),last=final?'':parts.pop();parts.filter(Boolean).forEach(t=>{const m=findCards(list(),t);if(m.length)add(m[0].id);else toast('Pas de carte « '+t+' »')});inp.value=last;showSug()};
   const showSug=()=>{const t=inp.value.trim();const m=t?findCards(list(),t).slice(0,8):[];sug.innerHTML=m.map(c=>`<button type="button" class="chip" data-addc="${esc(c.id)}">${esc(c.n)} · ${esc(c.nm)}</button>`).join('')};
   inp.addEventListener('input',()=>{if(/[,;\s]$/.test(inp.value))parse(false);else showSug()});
   inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();parse(true)}});
   el.querySelector('[name=bk]').onchange=e=>{bk=e.target.value;picked=[];drawP();showSug()};
   el.addEventListener('click',e=>{const a=e.target.closest('[data-addc]');if(a){add(a.dataset.addc);inp.value='';showSug();inp.focus();return}const r=e.target.closest('[data-rmp]');if(r){picked.splice(+r.dataset.rmp,1);drawP()}});
   el.querySelector('[data-ok]').onclick=()=>{if(inp.value.trim())parse(true);if(!picked.length){toast('Ajoute au moins une carte');return}let nw=0;const s=st();
     picked.forEach(id=>{const c={qty:0,...(s[id]||{})};if(!num(c.qty))nw++;setCard(id,{...c,qty:num(c.qty)+1})});
     if(p)setP(pid,{...p,openLog:(Array.isArray(p.openLog)?p.openLog:[]).concat([{d:today(),cards:picked.slice(0,60),val:Math.round(picked.reduce((a,id)=>a+num(s[id]?.ebay),0)*100)/100}])});
     sfx('badge');toast(`${picked.length} carte${picked.length>1?'s':''} rangée${picked.length>1?'s':''}${nw?`, dont ${nw} nouvelle${nw>1?'s':''}`:''}`);tab='classeur';bnd=bk;sec='all';own='all';q='';anim=true;close();checkGoal()};
   setTimeout(()=>inp.focus(),50)})}

/* ---------- Séance photo : tes cartes sans photo, l'une après l'autre ---------- */
function photoSession(){const l=allCards().filter(({info,o})=>info&&num(o?.qty)>0&&!o.photo);let i=0;
  if(!l.length){toast('Toutes tes cartes ont déjà une photo');return}
  const bg=document.createElement('div');bg.className='sheetbg';document.body.appendChild(bg);
  const draw=()=>{if(i>=l.length){bg.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h3>Séance terminée</h3><p class="note">Tu as fait le tour de tes cartes sans photo.</p><div class="acts"><button class="btn" data-end>Fermer</button></div></div>`;return}
    const{info,o}=l[i];bg.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><p class="note">Carte ${i+1} sur ${l.length}</p><h3>${esc(info.nm)}</h3><p class="note">${esc(info.n)} · ${esc(info.rl||'')} · ${esc(info.set)}</p>
     <div class="bigface"><span class="tile own"><span class="cf">${face(info,o)}</span></span></div>
     <div class="acts"><button class="btn" data-shot>Prendre la photo</button><button class="btn alt" data-skip>Passer</button><button class="btn alt" data-end>Terminer</button></div></div>`;const b=bg.querySelector('[data-shot]');b&&b.focus()};
  bg.addEventListener('click',e=>{if(e.target.closest('[data-shot]')){pfTarget={k:'c',id:l[i].id,after:()=>{i++;draw()}};pf.click()}else if(e.target.closest('[data-skip]')){i++;draw()}else if(e.target.closest('[data-end]')||e.target===bg){bg.remove();render()}});draw()}

/* ---------- Vitrine : tes plus belles pièces, sans les prix ---------- */
const RANK={FR:9,SIR:8,RGB:8,IR:7,CC:6,DR:5,PK:4,R:3,C:1};
function vitrine(){const cards=allCards().filter(({info,o})=>info&&num(o?.qty)>0).sort((a,b)=>(RANK[b.info.r]||2)-(RANK[a.info.r]||2)||num(b.o.ebay)-num(a.o.ebay));
  const rare=cards.filter(x=>HOLO.has(x.info.r)),rest=cards.length-rare.length,sealed=Object.values(P).filter(p=>num(p.qty)>0);
  return `<h2>Mes cartes rares</h2>${rare.length?`<div class="vgrid stg">${rare.slice(0,60).map(({id,info,o})=>`<button class="tile own" data-card="${esc(id)}" aria-label="${esc(info.nm+' '+info.n)}"><span class="cf">${face(info,o)}<span class="shine"></span></span><span class="cap"><span class="nm">${esc(info.nm)}</span><span class="rt">${esc(info.rl||'')}</span></span></button>`).join('')}</div>`:'<div class="empty">Pas encore de carte rare.</div>'}
  ${rest?`<p class="note">Et ${rest} autre${rest>1?'s':''} carte${rest>1?'s':''} dans les classeurs.</p>`:''}
  <h2>Mon scellé</h2>${sealed.length?`<div class="vshelf stg">${sealed.map(p=>`<div class="vs"><div class="pimg s-${esc(p.set||'AUT')}">${thumb(p,art(p.type,p.set))}${num(p.qty)>1?`<span class="pq">×${num(p.qty)}</span>`:''}</div><b>${esc(p.name)}</b></div>`).join('')}</div>`:'<div class="empty">Pas de scellé en stock.</div>'}`}

/* ---------- Accueil ---------- */
function quick(){return `<div class="quick stg"><button data-go="scelle"><em style="--c:#e0691f">◆</em><span><b>J'ai ouvert un booster</b><small>Range tes cartes en tapant leurs numéros</small></span></button>
  <button data-act="scan"><em style="--c:#e0303a">◎</em><span><b>Scanner mes cartes</b><small>Photo, détourage et rangement automatique</small></span></button>
  <button data-go="vitrine"><em style="--c:#7a63c9">★</em><span><b>Ma vitrine</b><small>À montrer à tes amis, sans les prix</small></span></button>
  <button data-act="pdf"><em style="--c:#1a9384">≡</em><span><b>Compte rendu PDF</b><small>L'argent investi, en détail</small></span></button></div>`}

/* ---------- Compte rendu PDF de l'argent investi (généré dans la page, polices standard du PDF) ---------- */
function pdfReport(){const t=totals(),NL=String.fromCharCode(10),W=595,H=842,M=40,pages=[];let cur=null,y=0;
 const MAP={8364:128,8217:146,8216:145,8220:147,8221:148,8211:150,8212:151,8230:133,339:156,338:140,8239:32,8201:32,8722:45,8594:62,8627:62};
 const enc=s=>{let o='';for(const ch of String(s)){let c=ch.codePointAt(0);if(MAP[c]!=null)c=MAP[c];else if(c>255)c=63;if(c===40||c===41||c===92)o+=String.fromCharCode(92);o+=String.fromCharCode(c)}return o};
 const cw=c=>'0123456789€$+'.includes(c)?.556:" ,.;:!'il|()[]-/".includes(c)?.28:(c>='A'&&c<='Z')?.68:'mwMW'.includes(c)?.85:.52;
 const tw=(s,sz,b)=>[...String(s)].reduce((a,c)=>a+cw(c),0)*sz*(b?1.06:1);
 const fit=(s,w,sz,b)=>{s=String(s);if(tw(s,sz,b)<=w)return s;while(s.length>1&&tw(s+'…',sz,b)>w)s=s.slice(0,-1);return s+'…'};
 const newPage=()=>{cur=[];pages.push(cur);y=H-M};
 const txt=(x,yy,s,sz,b,col)=>cur.push('BT /'+(b?'F2':'F1')+' '+sz+' Tf '+(col||'0.06 0.12 0.1')+' rg '+x.toFixed(1)+' '+yy.toFixed(1)+' Td ('+enc(s)+') Tj ET');
 const rtxt=(xr,yy,s,sz,b,col)=>txt(xr-tw(s,sz,b),yy,s,sz,b,col);
 const rect=(x,yy,w,h,col)=>cur.push(col+' rg '+x.toFixed(1)+' '+yy.toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1)+' re f');
 const rule=yy=>cur.push('0.86 0.89 0.87 RG 0.5 w '+M+' '+yy.toFixed(1)+' m '+(W-M)+' '+yy.toFixed(1)+' l S');
 const need=h=>{if(y-h<M+24)newPage()};
 const h2=s=>{need(70);y-=10;txt(M,y-13,s,13,true,'0.04 0.48 0.35');y-=24};
 const note=s=>{need(14);txt(M,y-9,fit(s,W-2*M,8.5),8.5,false,'0.34 0.4 0.37');y-=14};
 const table=(cols,rows)=>{const sz=8.5,rh=15;const head=()=>{rect(M,y-rh+2,W-2*M,rh,'0.93 0.96 0.95');let x=M;cols.forEach(c=>{c.r?rtxt(x+c.w-6,y-9,c.l,sz,true):txt(x+6,y-9,c.l,sz,true);x+=c.w});y-=rh+2};
   need(rh*2+4);head();rows.forEach(r=>{if(y-rh<M+24){newPage();head()}if(r.bg)rect(M,y-rh+2,W-2*M,rh,r.bg);let x=M;cols.forEach((c,i)=>{const v=fit(r.v[i]??'',c.w-12,sz,r.b);const cl=(r.cols&&r.cols[i])||r.col;c.r?rtxt(x+c.w-6,y-9,v,sz,r.b,cl):txt(x+6,y-9,v,sz,r.b,cl);x+=c.w});y-=rh;if(!r.bg)rule(y+2)});y-=6};
 const cost=p=>p.from?0:num(p.price);
 const st=p=>[num(p.qty)?num(p.qty)+' en stock':'',num(p.opened)?num(p.opened)+' ouvert'+(num(p.opened)>1?'s':''):'',num(p.traded)?num(p.traded)+' échangé'+(num(p.traded)>1?'s':''):''].filter(Boolean).join(' · ');
 const okD=d=>typeof d==='string'&&d.length===10&&!isNaN(Date.parse(d+'T12:00:00'));
 const dfr=d=>okD(d)?new Date(d+'T12:00:00').toLocaleDateString('fr-FR'):'';
 const PL=Object.values(P).filter(p=>num(p.qty)||num(p.opened)||num(p.traded)).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||String(a.name).localeCompare(String(b.name)));
 let pS=0,pO=0,pT=0;PL.forEach(p=>{pS+=cost(p)*num(p.qty);pO+=cost(p)*num(p.opened);pT+=cost(p)*num(p.traded)});
 const gold='1 0.96 0.84';

 newPage();rect(0,H-96,W,96,'0.05 0.5 0.36');txt(M,H-50,"Compte rendu de l'argent investi",21,true,'1 1 1');
 txt(M,H-72,'Collection Pokémon · édité le '+new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}),10,false,'0.88 0.96 0.92');y=H-116;
 const kp=[['Argent investi',eur(t.invest)],['Valeur actuelle',eur(t.value)],['Ventes de doubles',eur(t.sales)],['Bilan global',sgn(t.net)]],bw=(W-2*M-30)/4;
 kp.forEach((k,i)=>{const x=M+i*(bw+10);rect(x,y-52,bw,52,i===0?gold:'0.95 0.97 0.96');txt(x+9,y-18,k[0],8.5,false,'0.34 0.4 0.37');txt(x+9,y-40,fit(k[1],bw-16,13,true),13,true,i===3?(t.net<-0.005?'0.76 0.16 0.11':'0.04 0.46 0.33'):null)});y-=70;

 h2("Où est passé l'argent investi");
 table([{l:'Poste',w:395},{l:'Montant',w:120,r:1}],[{v:['Produits scellés encore en stock',eur(pS)]},{v:['Produits scellés ouverts',eur(pO)]},{v:['Produits scellés donnés en échange',eur(pT)]},{v:["Cartes achetées à l'unité",eur(t.spentS)]},{v:['Total investi',eur(t.invest)],b:1,bg:gold}]);
 note("Les produits reçus en échange ne comptent pas : c'est le prix payé pour ce qui a été donné qui reste dans le total.");

 // --- Valeur du scellé sur 30 jours ---
 const grey='0.34 0.4 0.37',lim=new Date(Date.now()-30*864e5).toISOString().slice(0,10),HS=hist().filter(h=>h.d>=lim),SP=Object.entries(P).filter(([,p])=>num(p.qty)>0);
 const priceAt=(id,i)=>{for(let j=i;j>=0;j--){const v=num(HS[j].p&&HS[j].p[id]);if(v)return v}for(let j=i+1;j<HS.length;j++){const v=num(HS[j].p&&HS[j].p[id]);if(v)return v}return num(P[id].ebay)};
 const nowV=SP.reduce((a,[,p])=>a+num(p.qty)*num(p.ebay),0);
 const pts=HS.map((h,i)=>({d:h.d,v:SP.reduce((a,[id,p])=>a+num(p.qty)*priceAt(id,i),0)}));
 if(pts.length&&pts[pts.length-1].d===today())pts[pts.length-1].v=nowV;else pts.push({d:today(),v:nowV});
 h2('Valeur du scellé sur 30 jours');
 if(pts.length>=2){const hg=130;need(hg+40);const x0=M+52,x1=W-M-6,yb=y-hg,yt=y-8,t0=Date.parse(pts[0].d),sp=Math.max(1,Date.parse(pts[pts.length-1].d)-t0);
  let mn=Math.min(...pts.map(p=>p.v)),mx=Math.max(...pts.map(p=>p.v));if(mx-mn<1){mx+=1;mn=Math.max(0,mn-1)}
  const X=p=>x0+(Date.parse(p.d)-t0)/sp*(x1-x0),Y=v=>yb+(v-mn)/(mx-mn)*(yt-yb),up=pts[pts.length-1].v>=pts[0].v,col=up?'0.04 0.46 0.33':'0.76 0.16 0.11';
  [mx,mn].forEach(v=>{cur.push('0.86 0.89 0.87 RG 0.5 w '+x0+' '+Y(v).toFixed(1)+' m '+x1+' '+Y(v).toFixed(1)+' l S');rtxt(x0-6,Y(v)-3,eur0(v),7.5,false,grey)});
  cur.push(col+' RG 2 w 1 J 1 j '+pts.map((p,i)=>X(p).toFixed(1)+' '+Y(p.v).toFixed(1)+' '+(i?'l':'m')).join(' ')+' S');
  pts.forEach(p=>rect(X(p)-2,Y(p.v)-2,4,4,col));
  txt(x0,yb-13,dfr(pts[0].d),7.5,false,grey);rtxt(x1,yb-13,dfr(pts[pts.length-1].d),7.5,false,grey);y=yb-24;
  const d0=pts[pts.length-1].v-pts[0].v;
  table([{l:'Produit en stock',w:235},{l:'Qté',w:40,r:1},{l:'Prix au '+dfr(pts[0].d),w:85,r:1},{l:'Prix actuel',w:75,r:1},{l:'Variation',w:80,r:1}],
   SP.map(([id,p])=>{const a=HS.length?priceAt(id,0):num(p.ebay),b=num(p.ebay),q=num(p.qty);return{v:[p.name,q,a?eur(a):'—',b?eur(b):'—',a&&b?sgn((b-a)*q):'—'],w:Math.abs((b-a)*q)}}).sort((a,b)=>b.w-a.w)
   .concat([{v:['Valeur du scellé en stock','',eur(pts[0].v),eur(nowV),sgn(d0)],b:1,bg:gold}]));
  note('Quantités actuelles, aux prix relevés chaque jour (un relevé est gardé quand tu ouvres l\'appli ou quand les prix sont mis à jour).')}
 else note("Pas encore assez de relevés de prix pour tracer l'évolution : ouvre l'appli régulièrement pour en garder.");

 // --- Top 10 des cartes ---
 const ref30=(k,id)=>{for(const h of HS){const v=num(h[k]&&h[k][id]);if(v)return v}return 0};
 const TOP=allCards().filter(({info,o})=>info&&num(o?.qty)>0).map(({id,info,o})=>({k:'c',id,nm:info.nm,n:info.n,set:info.set,r:info.rl||'',pu:num(o.ebay),q:num(o.qty)}))
  .concat(Object.entries(S).filter(([,x])=>num(x.qty)>0).map(([id,x])=>({k:'s',id,nm:x.name,n:x.num||'',set:x.serie||'',r:x.rarity||'',pu:num(x.ebay),q:num(x.qty)})))
  .filter(x=>x.pu>0).sort((a,b)=>b.pu-a.pu).slice(0,10);
 if(TOP.length){h2('Top 10 de tes cartes les plus chères');
  table([{l:'#',w:24},{l:'Carte',w:150},{l:'Numéro',w:62},{l:'Série',w:98},{l:'Rareté',w:76},{l:'Prix',w:55,r:1},{l:'30 j',w:50,r:1}],
   TOP.map((x,i)=>{const o=ref30(x.k,x.id);return{v:[i+1,x.nm+(x.q>1?' ×'+x.q:''),x.n,x.set,x.r,eur(x.pu),o?sgn(x.pu-o):'—']}}).concat([{v:['','Total du top 10','','','',eur(TOP.reduce((a,x)=>a+x.pu*x.q,0)),''],b:1,bg:gold}]));
  note('Prix à l\'unité. « 30 j » : variation depuis le premier relevé des 30 derniers jours.')}

 h2('Détail des achats de scellé');
 table([{l:'Produit',w:178},{l:'Série',w:86},{l:'Date',w:56},{l:'Prix/pièce',w:56,r:1},{l:'Payé',w:56,r:1},{l:'Statut',w:83}],
  PL.map(p=>{const n=num(p.qty)+num(p.opened)+num(p.traded);return{v:[p.name,SERIES[p.set]||'',dfr(p.date),p.from?'échange':eur(num(p.price)),eur(cost(p)*n),st(p)]}}).concat([{v:['Total scellé','','','',eur(pS+pO+pT),''],b:1,bg:gold}]));

 const TR=Object.values(P).filter(p=>Array.isArray(p.tradeLog)&&p.tradeLog.length);
 if(TR.length){h2('Échanges');const rows=[];
  TR.forEach(p=>p.tradeLog.forEach(l=>{rows.push({v:[dfr(l.d),'Donné : '+(num(l.q)>1?num(l.q)+' × ':'')+p.name,eur(num(l.cost)),''],b:1});
   const tag=p.name+' (échange du '+(okD(l.d)?fmtD(l.d):'')+')',got=Object.values(P).filter(o=>o.from===tag);
   if(got.length)got.forEach(o=>rows.push({v:['','     Reçu : '+o.name,'',num(o.ebay)?eur(num(o.ebay)*(num(o.qty)+num(o.opened)+num(o.traded))):'—']}));
   else rows.push({v:['','     Reçu : '+String(l.got||''),'','']})}));
  table([{l:'Date',w:60},{l:'Produit',w:295},{l:'Prix payé',w:80,r:1},{l:'Revente est.',w:80,r:1}],rows);
  note('Revente estimée : valeur actuelle des produits reçus, au prix de revente sur eBay et Vinted (France).')}

 const SL=Object.values(S).filter(s=>num(s.paid)||num(s.qty));
 if(SL.length){h2("Cartes achetées à l'unité");
  table([{l:'Carte',w:200},{l:'Numéro',w:80},{l:'Série',w:155},{l:'Payé',w:80,r:1}],SL.map(s=>({v:[s.name,s.num||'',s.serie||'',eur(num(s.paid))]})).concat([{v:['Total','','',eur(t.spentS)],b:1,bg:gold}]))}


 pages.forEach((pg,i)=>{cur=pg;txt(M,22,'Valeurs de marché : estimations de revente, à titre indicatif.',7.5,false,'0.5 0.55 0.53');rtxt(W-M,22,'Page '+(i+1)+' / '+pages.length,7.5,false,'0.5 0.55 0.53')});
 const objs=[null,null,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'],kids=[];
 pages.forEach(pg=>{const s=pg.join(NL);objs.push('<< /Length '+s.length+' >>'+NL+'stream'+NL+s+NL+'endstream');const c=objs.length;objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+c+' 0 R >>');kids.push(objs.length)});
 objs[0]='<< /Type /Catalog /Pages 2 0 R >>';objs[1]='<< /Type /Pages /Kids ['+kids.map(k=>k+' 0 R').join(' ')+'] /Count '+kids.length+' >>';
 let out='%PDF-1.4'+NL;const off=[];objs.forEach((o,i)=>{off.push(out.length);out+=(i+1)+' 0 obj'+NL+o+NL+'endobj'+NL});
 const xr=out.length;out+='xref'+NL+'0 '+(objs.length+1)+NL+'0000000000 65535 f '+NL+off.map(o=>String(o).padStart(10,'0')+' 00000 n '+NL).join('')+'trailer'+NL+'<< /Size '+(objs.length+1)+' /Root 1 0 R >>'+NL+'startxref'+NL+xr+NL+'%%EOF';
 const bytes=new Uint8Array(out.length);for(let i=0;i<out.length;i++)bytes[i]=out.charCodeAt(i)&255;return bytes}
async function exportPDF(){if(!dl){toast('PDF indisponible ici');return}
  try{await dl.save({filename:'compte-rendu-pokemon-'+today()+'.pdf',data:pdfReport()});toast('PDF prêt')}catch(e){if(e&&e.code!=='declined')toast('PDF impossible ('+(e&&e.code||'erreur')+')')}}


function editSet(id){const s=id?SETS[id]:{name:'',cards:[]};if(!s)return;const txt=(s.cards||[]).map(x=>(Array.isArray(x)?x:[x.n,x.nm,x.r]).slice(0,3).join(';')).join('\n');
  sheet(`<h3>${id?'Modifier':'Ajouter'} une extension</h3><div class="form">${fld('Nom de l\'extension','name',s.name,'text','full')}<label class="full">Cartes, une par ligne : numéro;nom;rareté<textarea name="list" placeholder="001/165;Bulbizarre;Commune&#10;002/165;Herbizarre;Peu commune">${esc(txt)}</textarea></label></div>
  <p class="note">Plus simple : « + Extension » importe la liste, les images et les prix depuis TCGdex.</p>
  <div class="acts"><button class="btn" data-ok>Enregistrer</button><button class="btn alt" data-close>Annuler</button>${id?'<button class="btn warn" data-del>Supprimer l\'extension</button>':''}</div>`,(el,close)=>{
   el.querySelector('[data-ok]').onclick=()=>{const name=read(el,'name').trim();if(!name){toast('Donne un nom à l\'extension');return}
     const old={};(s.cards||[]).forEach(x=>{if(Array.isArray(x))old[x[0]]=x});const cards=el.querySelector('[name=list]').value.split('\n').map(l=>l.split(';').map(x=>x.trim())).filter(a=>a[0]&&a[1]).map(a=>{const o=old[a[0]];return o&&o.length>3?[a[0],a[1],a[2]||'',o[3],o[4]||'']:a.slice(0,3)});
     const k=id||nid();const o={...s,name,cards};SETS[k]=o;save('sets/'+k,o);bnd=k;close()};
   const d=el.querySelector('[data-del]');if(d)d.onclick=()=>{if(d.dataset.sure){delete SETS[id];save('sets/'+id,null);bnd='30C';close()}else{d.dataset.sure=1;d.textContent='Confirmer (les quantités restent gardées)'}}})}

/* Les données reçues pendant qu'on tape ou qu'une fenêtre est ouverte attendent : un seul rafraîchissement, une demi-seconde après la dernière modification */
let srT=0;function softRender(){clearTimeout(srT);srT=setTimeout(()=>{const a=document.activeElement;if(document.querySelector('.sheetbg,.scan,.rip,.celebr')||(a&&main.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))){softRender();return}render()},600)}
function render(){const keepV={};main.querySelectorAll('input[id]').forEach(i=>{if(i.type!=='file')keepV[i.id]=i.value});const keepF=document.activeElement&&main.contains(document.activeElement)?document.activeElement.id:'';
  render0();for(const k in keepV){const i=main.querySelector('#'+CSS.escape(k));if(i&&k!=='q'&&!i.value)i.value=keepV[k]}if(keepF){const i=main.querySelector('#'+CSS.escape(keepF));if(i){i.focus();try{const n=i.value.length;i.setSelectionRange(n,n)}catch(e){}}}}
function render0(){buildXI();const t=totals();kpis(t);
  main.innerHTML=hero(t)+'<div class="wrap">'+(tab==='bilan'?bilan(t):tab==='scelle'?scelle():tab==='classeur'?classeur():tab==='doubles'?doubles():tab==='souhaits'?souhaits():tab==='stats'?stats():tab==='vitrine'?vitrine():unite())+'</div>';document.body.classList.toggle('show',tab==='vitrine');queueSnap();
  document.querySelectorAll('#tabs button').forEach(b=>b.dataset.t===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(anim){anim=false;main.classList.remove('enter');void main.offsetWidth;main.classList.add('enter');main.querySelectorAll('.stg').forEach(g=>[...g.children].slice(0,24).forEach((c,i)=>c.style.setProperty('--i',i)));
    clearTimeout(render.t);render.t=setTimeout(()=>main.classList.remove('enter'),1800)}
  countUp();checkGoal()}

/* ---------- Fenêtres ---------- */
function sheet(html,bind,wide){const bg=document.createElement('div');bg.className='sheetbg';bg.innerHTML=`<div class="sheet${wide?' '+wide:''}" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(bg);
  const close=()=>{bg.remove();render()};bg.addEventListener('click',e=>{if(e.target===bg||e.target.closest('[data-close]'))close()});bind(bg.querySelector('.sheet'),close);const f=bg.querySelector('input,button');f&&f.focus()}
const fld=(l,n,v,ty='text',x='')=>`<label class="${x}">${l}<input name="${n}" type="${ty}" ${ty==='number'?'step="0.01" min="0" inputmode="decimal"':''} value="${esc(v??'')}"></label>`;
const priceFields=o=>fld(`Prix du marché (€/pièce)${o.src?' · source '+esc(o.src):''}`,'ebay',o.ebay||'','number')+fld('Date du relevé','ebayDate',o.ebayDate||'','date');
const read=(el,n)=>el.querySelector(`[name="${n}"]`).value;
/* Prix modifié à la main : la source devient « Manuel » */
const priceOut=(el,o)=>{const eb=num(read(el,'ebay')),ch=eb!==num(o.ebay);return {ebay:eb,ebayDate:read(el,'ebayDate')&&!ch?read(el,'ebayDate'):(ch&&eb?today():o.ebayDate||''),src:ch?'Manuel':(o.src||'')}};

/* ---------- Photos perso (stockées avec l'appli, réduites avant envoi) ---------- */
let assetsP=null;const getAssets=()=>assetsP||(assetsP=(window.claude&&claude.use?claude.use('assets'):Promise.resolve(null)).catch(()=>null));
function shrink(file){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const m=900,k=Math.min(1,m/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=Math.round(img.width*k);cv.height=Math.round(img.height*k);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(u);cv.toBlob(b=>b?res(b):rej(new Error('image')),'image/jpeg',.85)};img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('image'))};img.src=u})}
const photoField=(o,fb)=>'';
function bindPhoto(el,o,fb,card){return;const inp=el.querySelector('[name=photo]'),st=el.querySelector('[data-phs]'),v=el.querySelector('.phv');
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;const a=await getAssets();if(!a){st.textContent='Photos indisponibles ici.';return}
    try{const b=card?await cropFlow(f):await shrink(f);if(!b){inp.value='';return}st.textContent='Envoi…';const r=await a.upload(b);o.photo=r.id;v.innerHTML=thumb(o,fb);st.textContent='Photo ajoutée. Pense à enregistrer.'}catch(e){st.textContent='Envoi impossible.'}};
  const rm=el.querySelector('[data-nophoto]');if(rm)rm.onclick=()=>{o.photo='';v.innerHTML=fb;st.textContent='Photo retirée. Pense à enregistrer.'}}
/* Mode photo rapide : un appui sur un élément ouvre directement l'appareil photo ou la galerie */
const pf=$('#pf');
pf.addEventListener('change',async()=>{const f=pf.files&&pf.files[0],t=pfTarget;pf.value='';if(!f||!t)return;const a=await getAssets();if(!a){toast('Photos indisponibles ici');return}
  try{const b=t.k==='p'?await shrink(f):await cropFlow(f);if(!b)return;toast('Envoi de la photo…');const r=await a.upload(b);
    if(t.k==='p'&&P[t.id])setP(t.id,{...P[t.id],photo:r.id});else if(t.k==='s'&&S[t.id])setS(t.id,{...S[t.id],photo:r.id});else if(t.k==='c')setCard(t.id,{qty:0,...getCard(t.id),photo:r.id});
    toast('Photo ajoutée');sfx('pop');if(t.after)t.after();else render()}catch(e){toast('Envoi impossible')}});

function editP(id){const p=id?{...P[id]}:{set:'DLR',type:'Booster',qty:1,opened:0,date:today()};
  sheet(`<h3>${id?'Modifier':'Ajouter'} un produit scellé</h3><div class="form"><label class="full">Choisir dans la liste (remplit le nom, la série et le type)<select name="cat"><option value="">— Produit de la liste —</option>${Object.entries(CAT).map(([k,l])=>`<optgroup label="${SERIES[k]}">${l.map((x,i)=>`<option value="${k}|${i}">${esc(x[0])}</option>`).join('')}</optgroup>`).join('')}</select></label>${fld('Nom','name',p.name,'text','full')}
  <label>Série<select name="set">${Object.entries(SERIES).map(([k,l])=>`<option value="${k}"${p.set===k?' selected':''}>${l}</option>`).join('')}</select></label>
  <label>Type<select name="type">${TYPES.map(k=>`<option${p.type===k?' selected':''}>${esc(k)}</option>`).join('')}</select></label>
  ${fld('Prix d\'achat (€/pièce)','price',p.price||'','number')}${fld('Date d\'achat','date',p.date||'','date')}
  ${fld('En stock (scellés)','qty',p.qty??0,'number')}${fld('Déjà ouverts','opened',p.opened??0,'number')}${fld('Donnés en échange','traded',p.traded??0,'number')}${p.from?`<p class="note full">Reçu contre ${esc(p.from)}</p>`:''}${priceFields(p)}${photoField(p,art(p.type,p.set))}</div>
  <div class="acts"><button class="btn" data-ok>Enregistrer</button>${id&&num(p.qty)>0?'<button class="btn alt" data-ann>Annonce Vinted/eBay</button>':''}<button class="btn alt" data-close>Annuler</button>${id?'<button class="btn warn" data-del>Supprimer</button>':''}</div>`,(el,close)=>{
   const an=el.querySelector('[data-ann]');if(an)an.onclick=()=>{close();listing('p',id)};
   el.querySelector('[name=cat]').onchange=e=>{const v=e.target.value;if(!v)return;const[k,i]=v.split('|'),x=CAT[k][+i];el.querySelector('[name=name]').value=x[0];el.querySelector('[name=set]').value=k;el.querySelector('[name=type]').value=x[1]};
   bindPhoto(el,p,art(p.type,p.set));
   el.querySelector('[data-ok]').onclick=()=>{const name=read(el,'name').trim();if(!name){toast('Donne un nom au produit');return}
     const o={...p,name,set:read(el,'set'),type:read(el,'type'),price:num(read(el,'price')),date:read(el,'date'),qty:Math.round(num(read(el,'qty'))),opened:Math.round(num(read(el,'opened'))),traded:Math.round(num(read(el,'traded'))),...priceOut(el,p)};
     setP(id||nid(),o);close()};
   const d=el.querySelector('[data-del]');if(d)d.onclick=()=>{if(d.dataset.sure){setP(id,null);close()}else{d.dataset.sure=1;d.textContent='Confirmer la suppression'}}})}

function tradeP(id){const p=P[id];if(!p||num(p.qty)<1)return;const newRow=()=>({name:'',set:p.set==='DLR'?'30C':'DLR',type:'Booster',qty:1,val:''});let rows=[newRow()];
  const catOpts=`<option value="">— Produit de la liste —</option>${Object.entries(CAT).map(([k,l])=>`<optgroup label="${SERIES[k]}">${l.map((x,i)=>`<option value="${k}|${i}">${esc(x[0])}</option>`).join('')}</optgroup>`).join('')}`;
  sheet(`<h3>Échanger ${esc(p.name)}</h3><p class="note">Payé ${eur(num(p.price))} pièce · ${num(p.qty)} en stock</p>
  <div class="form" id="tf">${fld('Quantité donnée','q',1,'number')}${fld('Date de l\'échange','d',today(),'date')}${fld('Argent que tu as ajouté (€)','add','','number')}${fld('Argent que tu as reçu (€)','rec','','number')}</div>
  <h3 style="font-size:19px">Ce que tu as reçu</h3><div id="rows"></div>
  <button class="btn sm alt" type="button" data-addrow>+ Un autre produit reçu</button>
  <p class="note" id="alloc"></p>
  <div class="acts"><button class="btn" data-ok>Enregistrer l'échange</button><button class="btn alt" data-close>Annuler</button></div>`,(el,close)=>{
   const box=el.querySelector('#rows');
   const alloc=()=>{const q=Math.round(num(read(el,'q'))),cost=Math.max(0,num(p.price)*q+num(read(el,'add'))-num(read(el,'rec')));
     const ok=rows.filter(r=>String(r.name).trim()&&Math.round(num(r.qty))>0),tv=ok.reduce((a,r)=>a+num(r.val)*Math.round(num(r.qty)),0),tq=ok.reduce((a,r)=>a+Math.round(num(r.qty)),0);
     ok.forEach(r=>{const qq=Math.round(num(r.qty));r.alloc=tv>0?cost*num(r.val)*qq/tv:cost*qq/tq});return{q,cost,ok,tv}};
   const calc=()=>{const a=alloc();el.querySelector('#alloc').innerHTML=a.ok.length?`Coût réparti : <b>${eur(a.cost)}</b> → ${a.ok.map(r=>esc(r.name)+' '+eur(r.alloc/Math.round(num(r.qty)))+'/pièce').join(' · ')}${a.tv?`<br>Valeur reçue ${eur(a.tv)} · <b class="${cls(a.tv-a.cost)}">${sgn(a.tv-a.cost)}</b>`:''}`:'Ajoute au moins un produit reçu.'};
   const draw=()=>{box.innerHTML=rows.map((r,i)=>`<div class="card" style="padding:10px 12px;margin:8px 0" data-i="${i}"><div class="form" style="margin:0">
     <label class="full">Choisir dans la liste<select data-f="cat">${catOpts}</select></label>
     <label class="full">Nom<input data-f="name" value="${esc(r.name)}"></label>
     <label>Série<select data-f="set">${Object.entries(SERIES).map(([k,l])=>`<option value="${k}"${r.set===k?' selected':''}>${l}</option>`).join('')}</select></label>
     <label>Type<select data-f="type">${TYPES.map(k=>`<option${r.type===k?' selected':''}>${esc(k)}</option>`).join('')}</select></label>
     <label>Quantité<input data-f="qty" type="number" min="1" step="1" inputmode="numeric" value="${esc(r.qty)}"></label>
     <label>Revente estimée (€/pièce)<input data-f="val" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(r.val)}"></label>
     ${rows.length>1?`<button type="button" class="btn sm alt full" data-rm="${i}">Retirer ce produit</button>`:''}</div></div>`).join('');calc()};
   box.addEventListener('input',e=>{const t=e.target,f=t.dataset.f,c=t.closest('[data-i]');if(!f||!c)return;const r=rows[+c.dataset.i];
     if(f==='cat'){if(!t.value)return;const[k,i]=t.value.split('|'),x=CAT[k][+i];r.name=x[0];r.set=k;r.type=x[1];const ex=Object.values(P).find(o=>o.name===x[0]&&num(o.ebay));if(ex&&!num(r.val))r.val=num(ex.ebay);draw();return}
     r[f]=t.value;calc()});
   el.querySelector('#tf').addEventListener('input',calc);
   el.addEventListener('click',e=>{if(e.target.closest('[data-addrow]')){rows.push(newRow());draw()}const rm=e.target.closest('[data-rm]');if(rm){rows.splice(+rm.dataset.rm,1);draw()}});
   draw();
   el.querySelector('[data-ok]').onclick=()=>{const a=alloc();if(a.q<1||a.q>num(p.qty)){toast('Quantité donnée : entre 1 et '+num(p.qty));return}if(!a.ok.length){toast('Ajoute ce que tu as reçu');return}
     const d=read(el,'d')||today(),got=a.ok.map(r=>(Math.round(num(r.qty))>1?Math.round(num(r.qty))+' × ':'')+String(r.name).trim()).join(', ');
     setP(id,{...p,qty:num(p.qty)-a.q,traded:num(p.traded)+a.q,tradeLog:(Array.isArray(p.tradeLog)?p.tradeLog:[]).concat([{d,q:a.q,got,cost:Math.round(a.cost*100)/100,add:num(read(el,'add')),rec:num(read(el,'rec'))}])});
     a.ok.forEach(r=>{const qq=Math.round(num(r.qty)),v=num(r.val);setP(nid(),{name:String(r.name).trim(),set:r.set,type:r.type,price:Math.round(r.alloc/qq*100)/100,date:d,qty:qq,opened:0,ebay:v,ebayDate:v?today():'',src:v?'Estimation échange':'',from:p.name+' (échange du '+fmtD(d)+')'})});
     toast('Échange enregistré');close()}})}

function editS(id){const s=id?{...S[id]}:{qty:1};
  sheet(`<h3>${id?'Modifier':'Ajouter'} une carte à l'unité</h3><div class="form">${fld('Nom','name',s.name,'text','full')}${fld('Numéro','num',s.num)}${fld('Série','serie',s.serie)}${fld('Rareté','rarity',s.rarity)}${fld('Identifiant TCGdex (prix auto, ex. sv03-202)','tcg',s.tcg||'','text','full')}${fld('Quantité','qty',s.qty??1,'number')}${fld('Prix payé (€, total)','paid',s.paid||'','number')}${fld('Date d\'achat','date',s.date||'','date')}${priceFields(s)}${photoField(s,cardArt('AUT'))}</div>
  <div class="acts"><button class="btn" data-ok>Enregistrer</button><button class="btn alt" data-close>Annuler</button>${id?'<button class="btn warn" data-del>Supprimer</button>':''}</div>`,(el,close)=>{
   bindPhoto(el,s,cardArt('AUT'),1);
   el.querySelector('[data-ok]').onclick=()=>{const name=read(el,'name').trim();if(!name){toast('Donne un nom à la carte');return}
     setS(id||nid(),{...s,name,num:read(el,'num').trim(),serie:read(el,'serie').trim(),img:'',rarity:read(el,'rarity').trim(),tcg:read(el,'tcg').trim().replace(/[^A-Za-z0-9.\-]/g,''),qty:Math.round(num(read(el,'qty'))),paid:num(read(el,'paid')),date:read(el,'date'),...priceOut(el,s)});close();setTimeout(fillSingleImgs,600)};
   const d=el.querySelector('[data-del]');if(d)d.onclick=()=>{if(d.dataset.sure){setS(id,null);close()}else{d.dataset.sure=1;d.textContent='Confirmer la suppression'}}})}

function editC(id){const b=cardInfo(id);if(!b)return;const c={qty:0,...getCard(id)};
  sheet(`<div class="cgrid"><div class="cleft"><div class="bigface glow"><span class="tile${num(c.qty)?' own':''}"><span class="cf">${face(b,c)}${num(c.qty)&&HOLO.has(b.r)?'<span class="shine"></span>':''}</span></span></div>
   <div class="step"><button data-m aria-label="Retirer un exemplaire">−</button><b id="qv">${num(c.qty)}</b><button data-p aria-label="Ajouter un exemplaire">+</button><span class="note">exemplaire(s)</span></div></div>
  <div class="cright"><h3>${esc(b.nm)}</h3><p class="note">${esc(b.n)} · ${esc(b.rl||'')} · ${esc(b.set)}</p>
  <div class="cval"><b>${num(c.ebay)?eur(num(c.ebay)):'—'}</b>${/eBay/.test(c.src||'')?'<span>🇫🇷 cote française</span>':''}</div><div class="mkt"><b>Prix du marché</b>${c.src?`<div class="mrow"><span>${esc(c.src)}</span><span>${num(c.ebay)?eur(num(c.ebay)):'—'}</span></div>`:''}${num(c.cm)?`<div class="mrow"><span>Cardmarket toutes langues (moy. 7 j)</span><span>${eur(num(c.cm))}</span></div>`:''}<div class="mrow"><span>Relevé</span><span>${c.ebayDate?esc(fmtD(c.ebayDate)):'—'}</span></div></div>
  ${histBlock('c',id)}
  <div class="form"><label class="full chk"><input type="checkbox" name="wish"${c.wish?' checked':''}> ♥ Dans ma liste de souhaits</label>${priceFields(c)}${photoField(c,cardArt('30C'))}<label class="full">Statut des doubles<select name="dup">${Object.entries(STAT).map(([k,l])=>`<option value="${k}"${(c.dup||'')===k?' selected':''}>${l}</option>`).join('')}</select></label></div>
  <p class="note"><a class="lk" href="${ebayUrl('pokemon '+b.nm.replace(/ \(.*\)/,'')+' '+b.n+' '+b.set)}" target="_blank" rel="noopener">Voir les ventes terminées sur eBay.fr</a></p>
  <div class="acts"><button class="btn" data-ok>Enregistrer</button>${num(c.qty)>0?'<button class="btn alt" data-ann>Annonce</button><button class="btn alt" data-sellc>Vendue…</button>':''}<button class="btn alt" data-close>Fermer</button></div></div></div>`,(el,close)=>{
   const qv=el.querySelector('#qv');const saveQ=()=>{qv.textContent=c.qty;setCard(id,{qty:0,...(getCard(id)||{}),qty:c.qty})};el.querySelector('[data-p]').onclick=()=>{c.qty=num(c.qty)+1;saveQ();sfx('pop')};el.querySelector('[data-m]').onclick=()=>{c.qty=Math.max(0,num(c.qty)-1);saveQ()};
   bindPhoto(el,c,cardArt('30C'),1);const sb=el.querySelector('[data-sellc]');if(sb)sb.onclick=()=>{close();sell('c:'+id)};const an=el.querySelector('[data-ann]');if(an)an.onclick=()=>{close();listing('c',id)};
   el.querySelector('[data-ok]').onclick=()=>{setCard(id,{...c,dup:el.querySelector('[name=dup]').value,wish:el.querySelector('[name=wish]').checked,...priceOut(el,c)});close()}},'wide')}

function sell(key){const[k,id]=key.split(':');const o=k==='c'?getCard(id):S[id];if(!o)return;const nm=k==='c'?(cardInfo(id)?.nm||''):o.name,num0=k==='c'?(cardInfo(id)?.n||''):(o.num||'');
  sheet(`<h3>Vente d'une carte</h3><p class="note">${esc(nm)} · il te restera ${num(o.qty)-1} exemplaire(s).</p><div class="form">${fld('Prix de vente (€)','sp',o.ebay||'','number')}<label>Vendue sur<select name="where"><option>Vinted</option><option>eBay</option><option>En main propre</option><option>Autre</option></select></label>${fld('Date','sd',today(),'date','full')}</div>
  <div class="acts"><button class="btn" data-ok>Enregistrer la vente</button><button class="btn alt" data-close>Annuler</button></div>`,(el,close)=>{
   el.querySelector('[data-ok]').onclick=()=>{const pr=num(read(el,'sp')),n={...o,qty:Math.max(0,num(o.qty)-1),soldQty:num(o.soldQty)+1,soldTotal:num(o.soldTotal)+pr};k==='c'?setCard(id,n):setS(id,n);
     const sid=nid(),sl={d:read(el,'sd')||today(),k,id,name:(nm+' '+num0).trim(),price:pr,where:read(el,'where')};SA[sid]=sl;save('sales/'+sid,sl);sfx('badge');toast('Vente enregistrée');close()}})}

/* ---------- Ouverture d'un booster : le paquet tremble, se déchire et libère une gerbe d'étincelles ---------- */
function ripOpen(p,pid){sfx('rip');if(RM){toast('1 « '+p.name+' » passé en ouvert');pullSheet(pid);return}
  const a=art(p.type,p.set),cols=['#ffd45a','#ffffff','#3fc596','#ff7aa8','#7fd3ff'];let sp='';for(let i=0;i<14;i++)sp+=`<i class="rip-sp" style="--a:${Math.round(i*360/14)}deg;--c:${cols[i%cols.length]}"></i>`;
  const bg=document.createElement('div');bg.className='rip';bg.setAttribute('role','dialog');bg.setAttribute('aria-modal','true');
  bg.innerHTML=`<div class="rip-box"><div class="rip-burst"></div>${sp}<div class="rip-pack"><div class="rip-top">${a}</div><div class="rip-bot">${a}</div></div>
   <div class="rip-msg"><b>Ouvert !</b><span>1 × ${esc(p.name)} · ${eur(num(p.price))} passe dans « Mis dans les ouvertures »</span><div class="acts"><button class="btn" data-go>Ranger les cartes tirées</button><button class="btn alt" data-x>Fermer</button></div></div></div>`;
  document.body.appendChild(bg);const close=()=>bg.remove();
  bg.addEventListener('click',e=>{if(e.target.closest('[data-go]')){close();pullSheet(pid)}else if(e.target.closest('[data-x]')||e.target===bg)close()});
  setTimeout(()=>{const b=bg.querySelector('[data-go]');b&&b.focus()},1300)}

/* ---------- Holo : la carte s'incline et le reflet suit le doigt ou la souris ---------- */
let tiltEl=null;
function untilt(){if(tiltEl){tiltEl.classList.remove('tilt');tiltEl.style.removeProperty('--rx');tiltEl.style.removeProperty('--ry');tiltEl=null}}
document.addEventListener('pointermove',e=>{if(RM)return;const cf=e.target.closest&&e.target.closest('.tile.own .cf,.pimg');if(cf!==tiltEl)untilt();if(!cf)return;
  const r=cf.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;tiltEl=cf;cf.classList.add('tilt');
  cf.style.setProperty('--ry',((x-.5)*16).toFixed(1)+'deg');cf.style.setProperty('--rx',((.5-y)*16).toFixed(1)+'deg');
  const s=cf.querySelector('.shine');if(s){s.style.setProperty('--hx',(x*100).toFixed(0)+'%');s.style.setProperty('--hy',(y*100).toFixed(0)+'%');s.style.setProperty('--gx',(x*100).toFixed(0)+'%');s.style.setProperty('--gy',(y*100).toFixed(0)+'%')}},{passive:true});
document.addEventListener('pointerleave',untilt);document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')untilt()});

/* ---------- Scanner en direct : la caméra reste ouverte, la carte est détectée, détourée, lue et rangée toute seule ---------- */
const loadScript=src=>new Promise((res,rej)=>{if(document.querySelector(`script[src="${src}"]`))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('script'));document.head.appendChild(s)});
let ocrP=null;
function ocrWorker(){return ocrP||(ocrP=(async()=>{await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');return await Tesseract.createWorker('eng',1)})().catch(e=>{ocrP=null;throw e}))}
const toBlob=(cv,q=.86)=>new Promise((r,j)=>cv.toBlob(b=>b?r(b):j(new Error('image')),'image/jpeg',q));
function cvOf(img){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;c.getContext('2d').putImageData(new ImageData(img.data,img.width,img.height),0,0);return c}
function idOf(cv){return cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,cv.width,cv.height)}
function loadImg(file,max){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),cv=document.createElement('canvas');cv.width=Math.round(img.naturalWidth*k);cv.height=Math.round(img.naturalHeight*k);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(u);res(cv)};img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('image'))};img.src=u})}
/* Lit le numéro (en bas) et le nom (en haut) de la carte redressée */
async function readCard(card){const w=await ocrWorker(),nums=[];
  await w.setParameters({tessedit_char_whitelist:'0123456789/',tessedit_pageseg_mode:'11'});
  for(const z of [[.895,.985],[.86,.995]]){const r=await w.recognize(cvOf(Vision.strip(card,z[0],z[1])));
    const words=(r.data.words||[]).map(x=>({t:x.text,c:x.confidence}));
    Vision.parseNumber(r.data.text).forEach(x=>{const wd=words.find(y=>y.t.replace(/\s/g,'').includes(x.a+'/'))||words.find(y=>y.t.includes(x.b));nums.push({...x,conf:wd?wd.c:50})});if(nums.length)break}
  let title='';try{await w.setParameters({tessedit_char_whitelist:'',tessedit_pageseg_mode:'7'});const r=await w.recognize(cvOf(Vision.strip(card,.012,.085,.1,.8,3)));title=r.data.text.trim()}catch(e){}
  return{nums,title}}
const normName=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
function nameSim(a0,b0){const a=normName(a0),b=normName(b0);if(!a||!b)return 0;if(a.includes(b))return 1;const ws=String(b0).split(/[\s'’-]+/).map(normName).filter(x=>x.length>=4),hit=ws.filter(x=>a.includes(x)).length;if(hit)return Math.max(.6+.4*hit/ws.length,dice(a,b));return dice(a,b)}
function dice(a,b){const bg=x=>{const m={};for(let i=0;i<x.length-1;i++){const k=x.substr(i,2);m[k]=(m[k]||0)+1}return m},A=bg(a),B=bg(b);let n=0,ta=0,tb=0;for(const k in A){ta+=A[k];if(B[k])n+=Math.min(A[k],B[k])}for(const k in B)tb+=B[k];return ta+tb?2*n/(ta+tb):0}
const CONF={'0':'869','8':'0631','6':'085','9':'08','3':'8','1':'7','7':'1','5':'6'};
function numVariants(a){const out=new Set([a]);for(let i=0;i<a.length;i++)for(const r of CONF[a[i]]||'')out.add(a.slice(0,i)+r+a.slice(i+1));return[...out]}
const binName=b=>b==='30C'?'30e Anniversaire':String(SETS[b]?.name||'Extension');
const nzN=s=>String(s||'').toUpperCase().replace(/\s/g,'').split('/').map(x=>x.replace(/^0+(?=\d)/,'')).join('/');
function scanPool(){const bins=scanBnd==='all'?['30C',...Object.keys(SETS)]:[scanBnd],pool=[];bins.forEach(b=>binderCards(b).forEach(c=>pool.push({id:c.id,c,set:binName(b)})));return pool}
/* Candidats : numéro lu (et ses confusions courantes 0/8/6…), classés par ressemblance du nom lu en haut de la carte */
function matchCard({nums,title}){const pool=scanPool(),seen=new Map();
  for(const x of nums){const b=nzN(x.b);for(const v of numVariants(x.a)){const k=nzN(v+'/'+x.b);pool.filter(p=>nzN(p.c.n)===k||(v===x.a&&nzN(p.c.n).split('/')[0]===nzN(v)&&nzN(p.c.n).split('/')[1]!==b&&false)).forEach(p=>{const ex=v===x.a,sc=(ex?.35:0)+nameSim(title,p.c.nm)*.65,o=seen.get(p.id);if(!o||o.sc<sc)seen.set(p.id,{...p,sc,ex,conf:x.conf})})}}
  if(!seen.size&&normName(title).length>=4)pool.forEach(p=>{const ns=nameSim(title,p.c.nm);if(ns>=.6)seen.set(p.id,{...p,sc:ns*.65,ex:false,conf:0})});
  const m=[...seen.values()].sort((a,b)=>b.sc-a.sc).slice(0,8),top=m[0],ns=top?nameSim(title,top.c.nm):0;
  const sure=!!top&&((top.ex&&ns>=.45&&top.conf>=60)||(top.ex&&ns>=.7)||(!top.ex&&ns>=.8&&m.filter(x=>nameSim(title,x.c.nm)>=.8).length===1));
  return{m,sure,read:nums[0]?nums[0].a+'/'+nums[0].b:'',title}}

/* Réglage à la main des 4 coins (le coin plein = haut gauche de la carte) */
function cropView(host,src,q0,done,miss){const q=q0.map(p=>p.slice());
  host.innerHTML=`<p class="note" style="margin:0">${miss?'Carte non trouvée automatiquement : place les 4 coins sur ceux de la carte.':'Fais glisser les 4 coins sur ceux de la carte. Le coin plein marque le haut gauche.'}</p><div class="sc-stagew"><div class="sc-stage"></div></div>
   <div class="acts"><button class="btn" data-cok>Valider</button><button class="btn alt" data-crot>Pivoter</button><button class="btn alt" data-cfull>Cadre centré</button><button class="btn alt" data-cno>Annuler</button></div>`;
  const stage=host.querySelector('.sc-stage');src.className='sc-src';stage.appendChild(src);
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),poly=document.createElementNS(NS,'polygon');svg.setAttribute('viewBox',`0 0 ${src.width} ${src.height}`);svg.setAttribute('preserveAspectRatio','none');svg.appendChild(poly);stage.appendChild(svg);
  const hs=q.map((p,i)=>{const e=document.createElement('button');e.type='button';e.className='sc-h';e.setAttribute('aria-label','Coin '+(i+1)+', flèches pour déplacer');stage.appendChild(e);return e});
  const draw=()=>{poly.setAttribute('points',q.map(p=>p.join(',')).join(' '));hs.forEach((e,i)=>{e.style.left=q[i][0]/src.width*100+'%';e.style.top=q[i][1]/src.height*100+'%';e.classList.toggle('tl',i===0)})};
  const at=ev=>{const r=stage.getBoundingClientRect();return[Math.max(0,Math.min(src.width,(ev.clientX-r.left)/r.width*src.width)),Math.max(0,Math.min(src.height,(ev.clientY-r.top)/r.height*src.height)),r]};
  let drag=-1;
  stage.addEventListener('pointerdown',ev=>{const[x,y,r]=at(ev);let bi=-1,bd=Infinity;q.forEach((p,i)=>{const dd=Math.hypot(p[0]-x,p[1]-y);if(dd<bd){bd=dd;bi=i}});if(bd*r.width/src.width>70)return;drag=bi;try{stage.setPointerCapture(ev.pointerId)}catch(e){}ev.preventDefault()});
  stage.addEventListener('pointermove',ev=>{if(drag<0)return;const[x,y]=at(ev);q[drag]=[x,y];draw()});
  const up=()=>{drag=-1};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  hs.forEach((e,i)=>e.addEventListener('keydown',ev=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key];if(!k)return;ev.preventDefault();const st=src.width/120;q[i]=[Math.max(0,Math.min(src.width,q[i][0]+k[0]*st)),Math.max(0,Math.min(src.height,q[i][1]+k[1]*st))];draw()}));
  host.querySelector('[data-cok]').onclick=()=>done(q);host.querySelector('[data-crot]').onclick=()=>{q.push(q.shift());draw()};
  host.querySelector('[data-cfull]').onclick=()=>done('full');host.querySelector('[data-cno]').onclick=()=>done(null);draw()}
/* Photo d'une carte depuis sa fiche ou le mode photo : détourage automatique, à valider */
function cropFlow(file){return new Promise(async res=>{const bg=document.createElement('div');bg.className='scan';bg.setAttribute('role','dialog');bg.setAttribute('aria-modal','true');
  bg.innerHTML='<div class="sc-in"><div class="sc-top"><b>Détourage de la carte</b></div><div class="sc-body"><p class="note"><span class="sc-spin"></span>Recherche de la carte dans la photo…</p></div></div>';document.body.appendChild(bg);
  let src;try{src=await loadImg(file,1600)}catch(e){bg.remove();toast('Image illisible');return res(null)}
  const id=idOf(src),r=Vision.detect(id);
  cropView(bg.querySelector('.sc-body'),src,r?r.quad:Vision.defQuad(src.width,src.height),async q=>{if(!q){bg.remove();return res(null)}
    try{const out=cvOf(Vision.warp(id,q==='full'?Vision.defQuad(src.width,src.height):q));bg.remove();res(await toBlob(out))}catch(e){bg.remove();toast('Détourage impossible');res(null)}},!r)})}

let scanMode='add',scanBnd='all',scanAuto=null,scanPhoto=null;
function openScan(){if(scanAuto===null){scanAuto=lsGet('pk_sauto')!=='0';scanPhoto=lsGet('pk_sphoto')||'none'}
  const bg=document.createElement('div');bg.className='scan live';bg.setAttribute('role','dialog');bg.setAttribute('aria-modal','true');bg.setAttribute('aria-label','Scanner de cartes');
  bg.innerHTML=`<div class="lv-cam"><video playsinline muted autoplay></video><canvas class="lv-ov"></canvas><div class="lv-msg" aria-live="polite"></div>
    <div class="lv-top"><button class="sc-x" data-x aria-label="Fermer le scanner">×</button><span class="lv-cnt"></span><button class="lv-ic" data-torch hidden>Lampe</button></div>
    <button class="lv-shot" data-shot aria-label="Prendre la carte maintenant"></button></div>
   <div class="lv-panel"><div class="lv-res"></div>
    <div class="tools lv-opts"><button class="chip" data-auto aria-pressed="${scanAuto}">Ajout automatique</button><button class="chip" data-mode="add" aria-pressed="${scanMode==='add'}">+1 exemplaire</button>
     
     <label class="lv-sel">Classeur<select data-bnd2><option value="all">Tous</option>${binderOptions(scanBnd)}</select></label>
     <label class="btn sm alt">Photos de la galerie<input type="file" accept="image/*" multiple hidden data-in></label></div></div>`;
  document.body.appendChild(bg);
  const video=bg.querySelector('video'),ov=bg.querySelector('.lv-ov'),msg=bg.querySelector('.lv-msg'),res=bg.querySelector('.lv-res'),cnt=bg.querySelector('.lv-cnt'),octx=ov.getContext('2d');
  const small=document.createElement('canvas'),sctx=small.getContext('2d',{willReadFrequently:true}),full=document.createElement('canvas'),fctx=full.getContext('2d',{willReadFrequently:true});
  let stream=null,track=null,timer=0,busy=false,last=null,stable=0,armed=true,gone=0,cur=null,added=[],torch=false,wake=null,closed=false,queue=[];
  const say=t=>{msg.textContent=t};
  const showCnt=()=>{cnt.textContent=added.length?`${added.length} carte${added.length>1?'s':''}`:''};
  const close=()=>{closed=true;clearInterval(timer);if(stream)stream.getTracks().forEach(t=>t.stop());try{wake&&wake.release()}catch(e){}bg.remove();render()};
  bg._close=close;
  async function startCam(){
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){say('Caméra indisponible dans ce navigateur : utilise « Photos de la galerie ».');return}
    try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})}
    catch(e){say(e&&e.name==='NotAllowedError'?'Accès à la caméra refusé : autorise-le dans les réglages du navigateur, ou utilise « Photos de la galerie ».':'Caméra introuvable : utilise « Photos de la galerie ».');return}
    if(closed){stream.getTracks().forEach(t=>t.stop());return}
    video.srcObject=stream;track=stream.getVideoTracks()[0];try{await video.play()}catch(e){}
    try{const c=track.getCapabilities&&track.getCapabilities();if(c&&c.torch)bg.querySelector('[data-torch]').hidden=false;if(c&&c.focusMode&&c.focusMode.includes('continuous'))track.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{})}catch(e){}
    try{wake=await navigator.wakeLock?.request('screen')}catch(e){}
    say('Pose une carte à plat dans le cadre, sur un fond uni.');timer=setInterval(tick,200)}
  /* Position de l'image vidéo dans l'écran (object-fit: contain) */
  const geo=()=>{const W=video.videoWidth,H=video.videoHeight,r=video.getBoundingClientRect(),k=Math.min(r.width/W,r.height/H);return{W,H,k,ox:(r.width-W*k)/2,oy:(r.height-H*k)/2,rw:r.width,rh:r.height}};
  function drawQuad(q,col){const g=geo(),dpr=devicePixelRatio||1;ov.width=g.rw*dpr;ov.height=g.rh*dpr;octx.setTransform(dpr,0,0,dpr,0,0);octx.clearRect(0,0,g.rw,g.rh);if(!q)return;
    octx.beginPath();q.forEach((p,i)=>{const x=g.ox+p[0]*g.k,y=g.oy+p[1]*g.k;i?octx.lineTo(x,y):octx.moveTo(x,y)});octx.closePath();octx.fillStyle=col+'33';octx.fill();octx.lineWidth=4;octx.strokeStyle=col;octx.stroke()}
  function tick(){if(busy||cur||!video.videoWidth||document.hidden)return;
    const W=video.videoWidth,H=video.videoHeight,k=Math.min(1,320/Math.max(W,H));small.width=Math.round(W*k);small.height=Math.round(H*k);sctx.drawImage(video,0,0,small.width,small.height);
    const r=Vision.detect(sctx.getImageData(0,0,small.width,small.height));
    if(!r){drawQuad(null);stable=0;last=null;if(++gone>=3)armed=true;return}
    gone=0;const q=r.quad.map(p=>[p[0]/k,p[1]/k]),diag=Math.hypot(W,H);
    const mv=last?Math.max(...q.map((p,i)=>Math.hypot(p[0]-last[i][0],p[1]-last[i][1])))/diag:1;
    if(!armed&&mv>.12)armed=true;
    if(armed&&Vision.area(q)/(W*H)<.12){stable=0;last=q;drawQuad(q,'#ffffff');say('Rapproche le téléphone : la carte doit remplir une bonne partie de l\'écran.');return}
    stable=mv<.025?stable+1:0;last=q;
    drawQuad(q,armed?(stable>=2?'#ffcb05':'#ffffff'):'#5ad38d');
    if(!armed){say('Carte enregistrée : pose la suivante.');return}
    say(stable>=2?'Ne bouge plus…':'Carte trouvée, tiens le téléphone immobile.');
    if(scanAuto&&stable>=4)capture(q)}
  function grab(){const W=video.videoWidth,H=video.videoHeight;full.width=W;full.height=H;fctx.drawImage(video,0,0,W,H);return fctx.getImageData(0,0,W,H)}
  async function capture(q,img){busy=true;armed=false;stable=0;try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
    try{const src=img||grab();const card=Vision.warp(src,q||Vision.defQuad(src.width,src.height));await handle(card,src,q)}catch(e){console.error(e);toast('Lecture impossible');cur=null}busy=false}
  /* Une carte redressée : lecture du numéro puis ajout automatique ou choix */
  async function handle(card,src,q){drawQuad(null);const cv=cvOf(card),url=URL.createObjectURL(await toBlob(cv,.8));
    cur={card,cv,url,src,q,cands:[],pick:null,read:'',state:'read'};paint();
    let rd;try{rd=await readCard(card)}catch(e){cur.state='ocrfail';paint();return}
    let m=matchCard(rd);
    if(!m.sure){try{const g=await tcgLookup(rd);if(g&&(!m.m.length||g.sc>m.m[0].sc)){m={...m,m:[g,...m.m.filter(x=>x.id!==g.id)],sure:g.sure}}}catch(e){}}
    cur.read=m.read;cur.title=m.title;cur.cands=m.m;
    if(m.sure&&scanAuto){cur.pick=m.m[0].id;return commit(true)}
    cur.state=m.m.length?'choose':'none';if(m.m.length)cur.pick=m.m[0].id;paint()}
  function paint(){const c=cur;if(!c){res.innerHTML=added.length?lastHtml():'<p class="note" style="margin:0">Les cartes scannées apparaissent ici. Tu peux annuler la dernière à tout moment.</p>';return}
    const st=c.state==='read'?'<span class="sc-spin"></span>Lecture du numéro…':c.state==='ocrfail'?'Lecture du numéro impossible (connexion ?). Cherche la carte :':c.state==='none'?`Numéro ${c.read?'lu : <b>'+esc(c.read)+'</b>, ':''}carte introuvable dans tes classeurs. Cherche-la :`:`Lu : <b>${esc(c.read||'?')}</b>${c.title?' · « '+esc(c.title.slice(0,30))+' »':''}. Vérifie la carte proposée :`;
    const sel=c.pick?cardInfo(c.pick):null,o=c.pick?getCard(c.pick):null;
    res.innerHTML=`<div class="lv-cur"><img src="${c.url}" alt="Carte détourée"><div class="lv-cd"><p class="note" style="margin:0">${st}</p>
      ${c.cands.length?`<div class="sug">${c.cands.map(x=>`<button type="button" class="pchip" data-pick="${esc(x.id)}" aria-pressed="${x.id===c.pick}">${esc(x.c.n)} ${esc(x.c.nm)} · ${esc(x.set)}</button>`).join('')}</div>`:''}
      ${c.state!=='read'?`<input id="scq" type="search" placeholder="Numéro (149/128) ou nom" autocomplete="off" aria-label="Chercher la carte"><div class="sug" id="scsug"></div>`:''}
      ${sel?`<p class="note" style="margin:0"><b>${esc(sel.nm)}</b> ${esc(sel.n)} · ${esc(sel.set)} · tu en as ${num(o?.qty)}</p>`:''}
      <div class="acts"><button class="btn sm" data-add${sel?'':' disabled'}>${scanMode==='add'?'Ajouter':'Enregistrer la photo'}</button><button class="btn sm alt" data-adj>Recadrer</button><button class="btn sm alt" data-skip>Passer</button></div></div></div>`}
  const lastHtml=()=>{const x=added[0];return `<div class="lv-cur"><img src="${x.url}" alt=""><div class="lv-cd"><p style="margin:0"><b>${esc(x.label)}</b></p><p class="note" style="margin:0">${esc(x.what)}</p><div class="acts"><button class="btn sm alt" data-undo>Annuler</button></div></div></div>
     ${added.length>1?`<div class="sc-recent">${added.slice(1,9).map(y=>`<figure><img src="${y.url}" alt=""><figcaption>${esc(y.label)}</figcaption></figure>`).join('')}</div>`:''}`};
  async function commit(auto){const c=cur;if(!c||!c.pick||c.saving)return;c.saving=true;
    const pend=c.cands.find(x=>x.id===c.pick&&x.setId);if(pend){try{await openTcgSet(pend.setId,false);buildXI()}catch(e){toast('Extension introuvable');c.saving=false;return}}
    const prev=getCard(c.pick),inf=cardInfo(c.pick),n={qty:0,...(prev||{})};
    const keep=false;
    if(scanMode==='add')n.qty=num(n.qty)+1;
    if(keep){try{n.photo=await PhotoStore.put(await toBlob(c.cv,.82))}catch(e){toast('Photo non enregistrée')}}
    setCard(c.pick,n);sfx('pop');
    added.unshift({id:c.pick,prev:prev?{...prev}:{qty:0},url:c.url,label:inf.nm+' '+inf.n,what:(scanMode==='add'?'Ajoutée, tu en as '+n.qty:'Photo enregistrée')+(auto?' · ajout automatique':'')});
    cur=null;showCnt();paint();say('Carte enregistrée : pose la suivante.');if(queue.length)nextFile()}
  function search(inp){const t=inp.value.trim(),bx=res.querySelector('#scsug');if(!bx)return;if(!t){bx.innerHTML='';return}
    const m=[];(scanBnd==='all'?['30C',...Object.keys(SETS)]:[scanBnd]).forEach(b=>findCards(binderCards(b),t).slice(0,6).forEach(c=>m.push({id:c.id,c,set:binName(b)})));
    bx.innerHTML=m.slice(0,10).map(x=>`<button type="button" class="chip" data-pickm="${esc(x.id)}">${esc(x.c.n)} · ${esc(x.c.nm)} · ${esc(x.set)}</button>`).join('')||'<span class="note">Aucune carte.</span>'}
  async function nextFile(){const f=queue.shift();if(!f)return;busy=true;say('Photo de la galerie…');try{const cv=await loadImg(f,1600),id=idOf(cv),r=Vision.detect(id);if(!r)toast('Carte non trouvée : recadre-la à la main');await handle(Vision.warp(id,r?r.quad:Vision.defQuad(cv.width,cv.height)),id,r?r.quad:null);if(!r&&cur)adjust()}catch(e){toast('Image illisible')}busy=false}
  function adjust(){const c=cur;if(!c||!c.src)return;const pane=document.createElement('div');pane.className='scan';pane.innerHTML='<div class="sc-in"><div class="sc-body"></div></div>';document.body.appendChild(pane);
    cropView(pane.querySelector('.sc-body'),cvOf(c.src),c.q||Vision.defQuad(c.src.width,c.src.height),async q=>{pane.remove();if(!q||cur!==c)return;URL.revokeObjectURL(c.url);const card=Vision.warp(c.src,q==='full'?Vision.defQuad(c.src.width,c.src.height):q);cur=null;await handle(card,c.src,q==='full'?null:q)},!c.q)}
  bg.addEventListener('click',e=>{if(e.target.closest('[data-x]'))return close();const t=e.target.closest('button');if(!t)return;const d=t.dataset;
    if('shot' in d){if(busy||cur)return;if(!video.videoWidth){toast('Caméra pas prête');return}capture(last&&stable>=1?last:null)}
    else if('auto' in d){scanAuto=!scanAuto;lsSet('pk_sauto',scanAuto?'1':'0');t.setAttribute('aria-pressed',scanAuto);toast(scanAuto?'Ajout automatique : la carte est prise dès qu\'elle ne bouge plus':'Ajout manuel : appuie sur le bouton rond')}
    else if(d.mode){scanMode=d.mode;bg.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===scanMode));paint()}
    else if('torch' in d){torch=!torch;track&&track.applyConstraints({advanced:[{torch}]}).catch(()=>toast('Lampe indisponible'));t.setAttribute('aria-pressed',torch)}
    else if('undo' in d){const x=added.shift();if(x){setCard(x.id,x.prev);URL.revokeObjectURL(x.url);toast('Annulé : '+x.label)}showCnt();paint()}
    else if(d.pick||d.pickm){const id=d.pick||d.pickm;if(cur){if(d.pickm&&!cur.cands.some(x=>x.id===id)){const inf=cardInfo(id);if(inf)cur.cands.unshift({id,c:inf,set:inf.set})}cur.pick=id;paint()}}
    else if('add' in d)commit(false);else if('adj' in d)adjust();
    else if('skip' in d){if(cur)URL.revokeObjectURL(cur.url);cur=null;paint();if(queue.length)nextFile()}});
  bg.addEventListener('change',e=>{const t=e.target;
    if(t.matches('[data-in]')){const fs=[...(t.files||[])];t.value='';if(!fs.length)return;queue=fs;if(!cur&&!busy)nextFile()}
    else if(t.matches('[data-bnd2]'))scanBnd=t.value;else if(t.matches('[data-keep]')){scanPhoto=t.value;lsSet('pk_sphoto',scanPhoto)}});
  bg.addEventListener('input',e=>{if(e.target.id==='scq')search(e.target)});
  document.addEventListener('visibilitychange',function vis(){if(closed){document.removeEventListener('visibilitychange',vis);return}if(!document.hidden&&video.paused)video.play().catch(()=>{})});
  paint();showCnt();startCam();ocrWorker().catch(()=>{})}

/* Recherche d'une carte dans toutes les extensions TCGdex : numéro « 149/128 » → extensions de 128 cartes → carte 149, vérifiée avec le nom lu */
async function tcgLookup({nums,title}){if(!nums.length)return null;const sets=await allSets();let best=null;
  for(const x of nums.slice(0,2)){const off=+x.b;const cand=sets.filter(s=>s.official===off&&!/^30th/.test(s.id)).slice(-6);
    for(const st of cand){for(const v of numVariants(x.a).slice(0,4)){const ids=[...new Set([String(+v).padStart(3,'0'),String(+v)])];
      for(const lid of ids){let j=null;try{j=await tcgJson('cards/'+encodeURIComponent(st.id+'-'+lid))}catch(e){continue}
        if(!j||!j.name)continue;const ns=nameSim(title,j.name),ex=v===x.a,sc=(ex?.35:0)+ns*.65;
        if(!best||sc>best.sc){const n=/^\d+$/.test(j.localId)?j.localId+'/'+String(st.official).padStart(String(j.localId).length,'0'):String(j.localId);
          best={id:setKey(st.id)+'~'+slug(n),c:{n,nm:String(j.name)},set:st.name,setId:st.id,sc,ex,sure:ex&&ns>=.6}}
        break}}}}
  return best&&best.sc>=.35?best:null}

/* ---------- Prix automatiques : cartes via TCGdex (prix Cardmarket), scellé via prices.json ---------- */
const TCG='https://api.tcgdex.net/v2/fr/';
let pricing=false;
const cmPrice=cm=>!cm?0:num(cm.avg7)||num(cm.avg30)||num(cm.trend)||num(cm.avg)||num(cm['avg7-holo'])||num(cm['trend-holo'])||0;
const manualLock=o=>o&&o.src==='Manuel'&&age(o.ebayDate)!=null&&age(o.ebayDate)<14;
/* prices.json : cotes françaises relevées chaque semaine par Claude (scellé, cartes, coefficient FR) */
let PJ=null;
async function loadPJ(){try{const r=await fetch('prices.json?t='+Date.now(),{cache:'no-store'});if(r.ok)PJ=await r.json()}catch(e){}return PJ}
const pjFresh=()=>PJ&&/^\d{4}-\d\d-\d\d$/.test(PJ.date||'')&&age(PJ.date)<=14;
const frCote=tcg=>{const f=PJ&&PJ.cards&&PJ.cards[tcg];if(!f||!num(f.p))return null;const d=/^\d{4}-\d\d-\d\d$/.test(f.d||'')?f.d:PJ.date;return d&&age(d)<=30?{...f,d}:null};
function frRatio(r){const R=PJ&&PJ.ratio;if(!pjFresh()||!R)return 0;const v=num(R.byRarity&&R.byRarity[r])||num(R.default);return v>0.2&&v<2?v:0}
function sealedPrices(){if(!pjFresh())return 0;const items=Array.isArray(PJ.items)?PJ.items:[],d=PJ.date;let n=0;
  for(const[id,p]of Object.entries(P)){const it=items.find(x=>x&&x.name===p.name);if(!it||!num(it.price)||manualLock(p))continue;if((p.ebayDate||'')>=d&&num(p.ebay)===num(it.price))continue;setP(id,{...p,ebay:Math.round(num(it.price)*100)/100,ebayDate:d,src:String(it.src||'Revente FR estimée').slice(0,60)});n++}
  return n}
/* Prix d'une carte : cote française relevée par Claude si elle existe, sinon prix Cardmarket du jour corrigé par le coefficient FR */
function cardPrice(tcg,rar,cm){const fr=frCote(tcg);
  if(fr)return{v:num(fr.p),src:String(fr.src||'Ventes FR').slice(0,50),d:fr.d};
  const p=cmPrice(cm);if(!p)return null;const k=frRatio(rar);
  return k?{v:p*k,src:'Cardmarket × coef. FR '+k.toFixed(2).replace('.',','),d:today()}:{v:p,src:'Cardmarket toutes langues',d:today()}}
/* Cartes suivies : on publie, sans rien qui identifie la personne, l'identifiant et le prix des cartes possédées de plus de 2 €, pour que la tâche hebdomadaire relève leur cote FR */
function pub(tcg,p){if(!(p>=2)||!window.Store||!Store.pub)return;const k='pk_pub_'+tcg;if(lsGet(k)===today())return;lsSet(k,today());Store.pub('wanted/'+tcg,{p:Math.round(p*100)/100,t:today()}).catch(()=>{})}
async function updatePrices(force){if(pricing||!db)return;pricing=true;const st=$('#status');await loadPJ();
  const list=allCards().filter(({info,o})=>info&&info.tcg&&o&&(num(o.qty)>0||o.wish)&&!manualLock(o)&&(force||o.ebayDate!==today())).map(x=>({k:'c',id:x.id,tcg:x.info.tcg,r:x.info.r}))
    .concat(Object.entries(S).filter(([,s])=>s&&s.tcg&&num(s.qty)>0&&!manualLock(s)&&(force||s.ebayDate!==today())).map(([id,s])=>({k:'s',id,tcg:s.tcg,r:''})));
  let done=0,ok=0,none=0,err=0,fr=0;const q=list.slice();
  const put=(x,c,j)=>{const v=Math.round(c.v*100)/100,o=x.k==='c'?(getCard(x.id)||{qty:0}):S[x.id];if(!o)return;const n={...o,ebay:v,ebayDate:c.d,src:c.src};if(j&&x.k==='s'&&typeof j.image==='string')n.img=j.image;if(j&&j.pricing&&j.pricing.cardmarket){const m=cmPrice(j.pricing.cardmarket);if(m)n.cm=Math.round(m*100)/100}x.k==='c'?setCard(x.id,n):setS(x.id,n)};
  const work=async()=>{while(q.length){const x=q.shift();
    if(frCote(x.tcg)){put(x,cardPrice(x.tcg,x.r,null));pub(x.tcg,num(getCard(x.id)?.cm)||num(frCote(x.tcg).p));ok++;fr++;done++;continue}
    try{const r=await fetch(TCG+'cards/'+encodeURIComponent(x.tcg));if(!r.ok)throw new Error(r.status);const j=await r.json(),c=cardPrice(x.tcg,(j&&j.rarity)||RL[x.r]||'',j&&j.pricing&&j.pricing.cardmarket);if(j&&j.pricing)pub(x.tcg,cmPrice(j.pricing.cardmarket));
      if(c){put(x,c,j);ok++}else none++}
    catch(e){err++}done++;if(st&&list.length)st.textContent=`Mise à jour des prix des cartes… ${done}/${list.length}`}};
  await Promise.all([work(),work(),work(),work()]);
  const sealed=sealedPrices();
  if(!err)lsSet('pk_tcgd',today());pricing=false;
  if(st)st.textContent=(Store.mode()==='local'?'Enregistré sur cet appareil':'Synchronisé')+(err?` · ${err} prix non récupérés (connexion ?)`:' · prix à jour')+(pjFresh()?` · cotes FR du ${fmtD(PJ.date)}`:' · pas encore de cotes FR')+` (${fr} cartes)`;
  if(force||ok||sealed)toast(`${ok} prix de cartes (dont ${fr} cotes FR)${sealed?` et ${sealed} de scellé`:''} mis à jour${none?` · ${none} sans prix`:''}${err?` · ${err} erreurs`:''}`);
  render()}
/* Un ancien import avait créé un 2e classeur « 30e Anniversaire » : on range ses cartes dans le classeur intégré, puis on le supprime */
function merge30(){let n=0,k0=0;for(const[k,s]of Object.entries(SETS)){if(!s||!/^30th(-c)?$/.test(String(s.tcg||'')))continue;k0++;
    for(const c of binderCards(k)){const o=X[c.id];if(!o)continue;const m=SET.find(x=>x.tcg===c.tcg);
      if(m){const cur=C[m.id];setC(m.id,cur?{...o,...cur,qty:Math.max(num(cur.qty),num(o.qty)),wish:!!(cur.wish||o.wish)}:o);n++}
      delete X[c.id];save('setcards/'+c.id,null)}
    delete SETS[k];save('sets/'+k,null);if(bnd===k)bnd='30C'}
  if(k0){toast('Classeurs 30e Anniversaire réunis en un seul');render()}}
/* Retrouve l'image d'une carte à l'unité : identifiant TCGdex, ou numéro + extension (ex. « MEP 080 », « 202/197 » + Flammes Obsidiennes) */
let fillingS=false;
async function fillSingleImgs(){if(fillingS)return;fillingS=true;try{
  for(const[id,s]of Object.entries(S)){if(!s||s.img||(s.tcg&&IMG[s.tcg]))continue;let cid=s.tcg||'';
    if(!cid){const nu=String(s.num||'').trim(),pm=nu.match(/^([A-Za-z]{2,5})\s*-?\s*(\d{1,4})$/),nm=nu.match(/^(\d{1,3})\s*\/\s*(\d{2,3})$/);
      if(pm)cid=pm[1].toLowerCase()+'-'+pm[2].padStart(3,'0');
      else if(nm){const sets=await allSets().catch(()=>[]),sn=normName(s.serie);const st=sets.find(x=>x.official===+nm[2]&&sn&&(sn.includes(normName(x.name))||normName(x.name).includes(sn)));if(st)cid=st.id+'-'+nm[1].padStart(3,'0')}}
    if(!cid)continue;
    if(IMG[cid]){setS(id,{...s,img:IMG[cid]});continue}
    try{const j=await tcgJson('cards/'+encodeURIComponent(cid));if(j&&nameSim(s.name,j.name)>=.6){const u=typeof j.image==='string'?j.image:IMG[cid];if(u)setS(id,{...S[id],img:u})}}catch(e){}}
  }finally{fillingS=false}}
function autoPrices(){if(lsGet('pk_tcgd')!==today())updatePrices(false)}

/* ---------- Importer une extension depuis TCGdex (liste, images, prix) ---------- */
async function tcgJson(p){const r=await fetch(TCG+p);if(!r.ok)throw new Error(r.status);return r.json()}
/* Toutes les extensions françaises (TCGdex), sans les extensions numériques de Pokémon TCG Pocket */
let ALLSETS=null;
async function allSets(){if(ALLSETS)return ALLSETS;try{const c=JSON.parse(lsGet('pk_sets')||'null');if(c&&c.d===today()&&Array.isArray(c.l)){ALLSETS=c.l;return ALLSETS}}catch(e){}
  const l=(await tcgJson('sets')).filter(x=>x&&x.id&&!/^(A\d|B\d|P-A)/.test(x.id)).map(x=>({id:String(x.id),name:String(x.name||x.id),logo:typeof x.logo==='string'?x.logo:'',official:num(x.cardCount&&x.cardCount.official),total:num(x.cardCount&&x.cardCount.total)}));
  ALLSETS=l;lsSet('pk_sets',JSON.stringify({d:today(),l}));return l}
const setKey=id=>id==='30th'||id==='30th-c'?'30C':'tcg-'+slug(id);
/* Ouvre (et crée au besoin) le classeur d'une extension */
async function openTcgSet(id,nav=true){const k=setKey(id);
  if(!(k==='30C'||SETS[k])){const s=await tcgJson('sets/'+encodeURIComponent(id)),off=num(s.cardCount&&s.cardCount.official)||'';
    const cards=(s.cards||[]).map(c=>[off&&/^\d+$/.test(c.localId)?c.localId+'/'+String(off).padStart(String(c.localId).length,'0'):String(c.localId),String(c.name||''),'',String(c.id||''),String(c.image||'')]);
    SETS[k]={name:String(s.name||'Extension'),tcg:String(s.id),cards};save('sets/'+k,SETS[k])}
  if(nav){bnd=k;tab='classeur';sec='all';own='all';q='';anim=true;try{history.replaceState(null,'','#classeur')}catch(e){}render();window.scrollTo({top:0})}
  return k}
function importSetSheet(){
  sheet(`<h3>Toutes les extensions</h3><p class="note">Toutes les extensions françaises, de Set de Base à aujourd'hui. Touche une extension pour ouvrir son classeur : la liste, les images et les prix viennent de TCGdex.</p>
   <input id="setq" type="search" placeholder="Chercher une extension (ex. 151, Évolutions…)" autocomplete="off" aria-label="Chercher une extension">
   <div class="setlist" id="setl"><p class="note">Chargement…</p></div>
   <div class="acts"><button class="btn alt" data-man>Saisir une liste à la main</button><button class="btn alt" data-close>Fermer</button></div>`,(el,close)=>{
    const box=el.querySelector('#setl'),inp=el.querySelector('#setq');let list=[];
    const draw=()=>{const t=normName(inp.value);const f=list.filter(x=>!t||normName(x.name).includes(t)||x.id.toLowerCase().includes(inp.value.trim().toLowerCase())).slice().reverse();
      box.innerHTML=f.length?f.map(x=>{const k=setKey(x.id),st=k==='30C'?C:X,have=(k==='30C'||SETS[k])?binderCards(k).filter(c=>num(st[c.id]?.qty)>0).length:0;
        return `<button type="button" class="setrow" data-set="${esc(x.id)}"><span class="setlogo">${x.logo?`<img src="${esc(x.logo)}.webp" alt="" loading="lazy" onerror="this.remove()">`:''}</span><span><b>${esc(x.name)}</b><small>${x.official?x.official+' cartes numérotées · ':''}${x.total} au total${have?` · <em>${have} possédée${have>1?'s':''}</em>`:''}</small></span></button>`}).join(''):'<p class="note">Aucune extension.</p>'};
    allSets().then(l=>{list=l;draw()}).catch(()=>{box.innerHTML='<p class="note">TCGdex inaccessible : vérifie ta connexion.</p>'});
    inp.addEventListener('input',draw);
    box.addEventListener('click',async e=>{const b=e.target.closest('[data-set]');if(!b)return;b.disabled=true;b.querySelector('small').textContent='Ouverture…';try{close();await openTcgSet(b.dataset.set)}catch(x){toast('Ouverture impossible')}});
    el.querySelector('[data-man]').onclick=()=>{close();editSet()}},'wide2')}

/* ---------- Sauvegarde complète : exporter, importer, compte ---------- */
async function exportBackup(){if(!dl){toast('Export indisponible');return}toast('Préparation de la sauvegarde…');
  const out={app:'collection-pokemon',v:1,date:today(),products:P,cards30:C,singles:S,setcards:X,sets:SETS,meta:META,history:H,sales:SA,photos:{}},ids=new Set();
  [P,C,S,X].forEach(m=>Object.values(m).forEach(o=>o&&o.photo&&ids.add(o.photo)));
  for(const id of ids){const u=await PhotoStore.load(id);if(u)out.photos[id]=u}
  await dl.save({filename:'sauvegarde-collection-'+today()+'.json',data:JSON.stringify(out)})}
async function importBackup(file,el){let j;try{j=JSON.parse(await file.text())}catch(e){toast('Fichier illisible');return}
  const cols=['products','cards30','singles','setcards','sets','meta','history','sales'],cnt=cols.map(c=>[c,j[c]&&typeof j[c]==='object'?Object.keys(j[c]).length:0]),np=Object.keys(j.photos||{}).length,tot=cnt.reduce((a,x)=>a+x[1],0);
  if(!tot&&!np){toast('Aucune donnée dans ce fichier');return}
  const box=el.querySelector('#bkimp');box.innerHTML=`<p class="note">${tot} éléments (scellé ${cnt[0][1]}, cartes ${cnt[1][1]+cnt[3][1]}, à l'unité ${cnt[2][1]}, historique ${cnt[6][1]}) et ${np} photo(s). Les éléments existants du même nom seront remplacés.</p><button class="btn" data-doimp>Importer</button>`;
  box.querySelector('[data-doimp]').onclick=async e=>{e.target.disabled=true;let n=0,p=0;
    for(const[c]of cnt){const m=j[c];if(!m||typeof m!=='object')continue;for(const[id,o]of Object.entries(m)){if(!o||typeof o!=='object'||/[\/]/.test(id))continue;try{await db.doc(c+'/'+id).set(o);n++}catch(x){}e.target.textContent=`Import… ${n}`}}
    for(const[id,d]of Object.entries(j.photos||{})){if(typeof d==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(d)&&d.length<950000&&!/[\/]/.test(id)){try{await PhotoStore.putData(id,d);p++}catch(x){}}}
    toast(`${n} éléments et ${p} photo(s) importés`);box.innerHTML=`<p class="note">Import terminé : ${n} éléments, ${p} photo(s).</p>`;lsSet('pk_tcgd','');setTimeout(autoPrices,800)}}
function backupSheet(){const u=Store.user();
  sheet(`<h3>Sauvegarde et compte</h3><p class="note">${Store.mode()==='local'?'Mode local : ta collection est enregistrée dans ce navigateur seulement. Pense à exporter une sauvegarde régulièrement.':'Connecté'+(u&&u.email?' avec '+esc(u.email):'')+' : ta collection est synchronisée entre tes appareils, même hors ligne.'}</p>
   <div class="acts"><button class="btn" data-exp>Exporter une sauvegarde (.json)</button><label class="btn alt phb">Importer une sauvegarde<input type="file" accept=".json,application/json" hidden data-imp></label>${Store.mode()==='cloud'?'<button class="btn alt" data-out>Se déconnecter</button>':''}<button class="btn alt" data-close>Fermer</button></div>
   <div id="bkimp"></div>`,(el)=>{
    el.querySelector('[data-exp]').onclick=exportBackup;el.querySelector('[data-imp]').onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)importBackup(f,el)};
    const o=el.querySelector('[data-out]');if(o)o.onclick=()=>window.signOutApp&&window.signOutApp()})}


/* ---------- Événements ---------- */
const go=t=>{if(!TITLES[t])t='bilan';tab=t;sec='all';own='all';q='';anim=true;try{if(location.hash.slice(1)!==t)history.replaceState(null,'','#'+t)}catch(e){}render();window.scrollTo({top:0})};
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h&&h!==tab&&TITLES[h])go(h)});
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)});
$('#tabs').addEventListener('keydown',e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const bs=[...document.querySelectorAll('#tabs button')],i=bs.findIndex(b=>b.dataset.t===tab),n=bs[(i+(/Down|Right/.test(e.key)?1:bs.length-1))%bs.length];e.preventDefault();go(n.dataset.t);n.focus()});
main.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.go){go(d.go);return}if(d.scroll){const s=$('#best');s&&s.scrollBy({left:+d.scroll*s.clientWidth*.8,behavior:RM?'auto':'smooth'});return}
  if(photoMode&&(d.card||d.editp||d.edits)){pfTarget=d.card?{k:'c',id:d.card}:d.editp?{k:'p',id:d.editp}:{k:'s',id:d.edits};pf.click();return}
  if(d.pst){pst=d.pst;anim=true;render()}else if(d.bnd){bnd=d.bnd;sec='all';anim=true;render()}else if(d.act==='addSet')importSetSheet();else if(d.act==='editSet')editSet(bnd);else if(d.act==='wishAll'){wishAll=!wishAll;render()}else if(d.act==='csv')exportCSV();else if(d.act==='pdf')exportPDF();
  else if(d.act==='session')photoSession();else if(d.act==='scan')openScan();else if(d.act==='prices')updatePrices(true);else if(d.listing){const[k,id]=d.listing.split(':');listing(k,id)}
  else if(d.act==='budget'){const v=num(main.querySelector('[name=budget]').value);const o={...(META.settings||{}),budget:v};META.settings=o;save('meta/settings',o);toast('Budget enregistré');render()}
  else if(d.act==='photo'){photoMode=!photoMode;if(photoMode)fast=false;toast(photoMode?'Mode photo : touche un élément pour lui donner ta photo':'Mode photo désactivé');render()}
  else if(d.got){const c={qty:0,...getCard(d.got)};setCard(d.got,{...c,qty:num(c.qty)+1});toast('Ajoutée à ton classeur');render()}else if(d.unwish){setCard(d.unwish,{...getCard(d.unwish),wish:false});render()}else if(d.sec){sec=d.sec;anim=true;render()}else if(d.own){own=d.own;anim=true;render()}else if(t.id==='fast'){fast=!fast;if(fast)photoMode=false;render()}
  else if(d.act==='addP')editP();else if(d.act==='addS')editS();else if(d.editp)editP(d.editp);else if(d.edits)editS(d.edits);else if(d.sell)sell(d.sell);
  else if(d.trade)tradeP(d.trade);
  else if(d.open){const p=P[d.open];if(p&&num(p.qty)>0){setP(d.open,{...p,qty:num(p.qty)-1,opened:num(p.opened)+1});render();ripOpen(p,d.open)}}
  else if(d.card){if(fast){const c={qty:0,...getCard(d.card)};setCard(d.card,{...c,qty:num(c.qty)+1});render();const n=main.querySelector(`[data-card="${d.card}"]`);if(n){n.classList.add('flash');n.focus()}}else editC(d.card)}});
main.addEventListener('change',e=>{const s=e.target.closest('[data-stat]');if(!s)return;const[k,id]=s.dataset.stat.split(':');if(k==='c')setCard(id,{...getCard(id),dup:s.value});else setS(id,{...S[id],dup:s.value});toast('Statut mis à jour')});
main.addEventListener('keydown',e=>{if(e.target.id==='hq'&&e.key==='Enter'){e.preventDefault();const v=e.target.value.trim();if(!v)return;tab='classeur';sec='all';own='all';q=v;bnd='30C';anim=true;try{history.replaceState(null,'','#classeur')}catch(x){}render();window.scrollTo({top:0})}});
let qT=0;main.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;clearTimeout(qT);qT=setTimeout(()=>{const box=$('#bnda');if(!box)return;const tmp=document.createElement('div');tmp.innerHTML=classeur();const nb=tmp.querySelector('#bnda');if(nb)box.innerHTML=nb.innerHTML},350)}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const sc=[...document.querySelectorAll('.scan')].pop();if(sc){if(sc._close)sc._close();else{sc.remove();render()}return}const r=document.querySelector('.rip');if(r){r.remove();return}const s=document.querySelector('.sheetbg');if(s){s.remove();render()}});

/* ---------- Plein écran (masque la barre de Claude et du navigateur) ---------- */
const fsBtn=$('#fs'),root=document.documentElement;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsReq=root.requestFullscreen||root.webkitRequestFullscreen;
const fsExit=document.exitFullscreen||document.webkitExitFullscreen;
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function enterFS(){if(!fsReq||fsEl())return;try{const p=fsReq.call(root);p&&p.catch&&p.catch(()=>{})}catch(e){}}
function syncFS(){const on=!!fsEl();fsBtn.textContent=on?'Quitter le plein écran':'Plein écran';fsBtn.setAttribute('aria-pressed',on)}
if(!fsReq)fsBtn.style.display='none';
fsBtn.addEventListener('click',e=>{e.stopPropagation();if(fsEl()){lsSet('pk_fs','0');try{fsExit.call(document)}catch(x){}}else{lsSet('pk_fs','1');enterFS();setTimeout(()=>{if(!fsEl())toast('Plein écran indisponible ici')},700)}});
document.addEventListener('fullscreenchange',syncFS);document.addEventListener('webkitfullscreenchange',syncFS);
/* Mode mémorisé : le premier appui n'importe où repasse en plein écran (le navigateur exige un appui). */
if(lsGet('pk_fs')==='1')document.addEventListener('click',()=>enterFS(),{capture:true,once:true});

/* ---------- Petits sons (coupés au départ) et thème clair / sombre ---------- */
let snd=lsGet('pk_snd')==='1',AC=null;
const SFX={pop:[[660,.12,0,'triangle',.12]],rip:[[160,.3,0,'sawtooth',.04],[520,.16,.8,'triangle',.12],[784,.2,.9,'sine',.12],[1046,.4,1,'sine',.12]],badge:[[523,.14,0],[659,.14,.11],[784,.14,.22],[1046,.45,.33]]};
function sfx(k){if(!snd||RM)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;(SFX[k]||[]).forEach(([f,d,st,ty,vol])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t0+st);g.gain.setValueAtTime(0.0001,t0+st);g.gain.exponentialRampToValueAtTime(vol||.12,t0+st+.015);g.gain.exponentialRampToValueAtTime(.0001,t0+st+d);o.connect(g).connect(AC.destination);o.start(t0+st);o.stop(t0+st+d+.05)})}catch(e){}}
const fab=$('#fab');fab&&fab.addEventListener('click',()=>openScan());
const bakBtn=$('#bak'),offBtn=$('#offi');bakBtn&&bakBtn.addEventListener('click',backupSheet);
const syncOff=()=>{if(offBtn)offBtn.textContent='Images : '+(useOff()?'officielles':'dessinées')};offBtn&&offBtn.addEventListener('click',()=>{offImg=!useOff();lsSet('pk_off',offImg?'1':'0');syncOff();render()});syncOff();
const sndBtn=$('#snd'),thBtn=$('#theme'),viewerTheme=root.getAttribute('data-theme');let th=lsGet('pk_theme')||'dark';
const syncSnd=()=>{sndBtn.textContent=snd?'Sons : activés':'Sons : coupés';sndBtn.setAttribute('aria-pressed',snd)};
const applyTh=()=>{if(th==='auto'){viewerTheme?root.setAttribute('data-theme',viewerTheme):root.removeAttribute('data-theme')}else root.setAttribute('data-theme',th);thBtn.textContent='Thème : '+({auto:'automatique',light:'clair',dark:'sombre'})[th]};
sndBtn.addEventListener('click',()=>{snd=!snd;lsSet('pk_snd',snd?'1':'0');syncSnd();sfx('pop')});
thBtn.addEventListener('click',()=>{th=th==='auto'?'dark':th==='dark'?'light':'auto';lsSet('pk_theme',th);applyTh()});
syncSnd();applyTh();

/* ---------- Données ---------- */
{const h=location.hash.slice(1);if(TITLES[h])tab=h}
render();
(async()=>{const st=$('#status');
  try{db=await window.claude?.use('db')}catch(e){db=null}
  if(!db){st.textContent='Sauvegarde indisponible : recharge la page.';return}
  const timer=setTimeout(()=>{st.textContent='Connexion lente : les données peuvent ne pas être à jour.'},10000);
  const sub=(col,setter,cur)=>db.collection(col).onSnapshot(snap=>{const m={};snap.docs.forEach(d=>{const v=d.data();if(v)m[d.id]={...v}});
      const loc=cur();for(const p in dirty)if(p.startsWith(col+'/')){const id=p.slice(col.length+1);if(loc[id])m[id]=loc[id];else delete m[id]}setter(m);
      if(!snap.metadata.fromCache){loaded|=1<<COLS.indexOf(col);if(loaded===ALL){clearTimeout(timer);st.textContent=Store.mode()==='local'?'Enregistré sur cet appareil (mode local)':'Synchronisé';if(!sub.done){sub.done=1;anim=true;setTimeout(autoPrices,1200);setTimeout(()=>{merge30();fillSingleImgs()},800)}}}
      softRender()},
    err=>{clearTimeout(timer);st.textContent='Données inaccessibles ('+(err&&err.code||'erreur')+').'});
  sub('products',m=>P=m,()=>P);sub('cards30',m=>C=m,()=>C);sub('singles',m=>S=m,()=>S);sub('setcards',m=>X=m,()=>X);sub('sets',m=>SETS=m,()=>SETS);sub('meta',m=>META=m,()=>META);sub('history',m=>H=m,()=>H);sub('sales',m=>SA=m,()=>SA);
  try{dl=await window.claude?.use('downloads')}catch(e){dl=null}})();
}
