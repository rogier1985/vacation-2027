/* Alles wat op beide versies hetzelfde is: dagen, berichtjes, weer, aftelklok. */
const DAGEN=[
{dag:'Donderdag 22 april',k:'22',m:'apr',plek:'Thuis',titel:'De koffers staan klaar!',foto:'koffers',alt:'Een stapel koffers, klaar voor vertrek',
 tekst:'Paspoorten, zonnebrillen, en voor mama iets chics. Anton heeft zijn waterpistool al onderin verstopt. Nog één nachtje slapen, en dan gaan we echt!',weetje:'Morgen vertrekken we',weer:['schiphol',14,'Nog één keer de jas aan. Daarna mag hij in de kast.']},
{dag:'Vrijdag 23 april',k:'23',m:'apr',plek:'Miami Beach',titel:'Op naar Miami!',foto:'arrival',alt:'Vanuit het vliegtuig: de kust van Miami',
 tekst:'We vertrekken vanaf Schiphol. Aan de andere kant van de oceaan wacht Miami Beach. Inchecken in Kasa El Paseo, en dan een eerste avond tussen de palmbomen.',weetje:'Amsterdam naar Miami',weer:['miami',29,'Jassen uit, zonnebril op!']},
{dag:'Zaterdag 24 april',k:'24',m:'apr',plek:'Miami Beach',titel:'De stad uit de films.',foto:'miami',alt:'Pastelkleurige gevels, palmbomen en een klassieke auto in Miami Beach',
 tekst:'Cubaanse koffie, voor pap de oude auto’s op Ocean Drive, en voor mam de winkels aan Lincoln Road. Vandaag is van ons, op ons eigen tempo.',weetje:'Een hele dag in South Beach',weer:['miami',29,'Eet uw ijsje snel op, anders smelt het.']},
{dag:'Zondag 25 april',k:'25',m:'apr',plek:'Miami, aan boord',titel:'Alle hens aan dek!',foto:'allurenassau',alt:'De boeg van de echte Allure of the Seas aan de kade',
 tekst:'We stappen aan boord van de Allure of the Seas. De skyline van Miami wordt langzaam kleiner. De eerste avond op zee begint.',weetje:'Vertrek om 16.00 uur',weer:['miami',29,'We zwaaien Miami uit in ons T-shirt.']},
{dag:'Maandag 26 april',k:'26',m:'apr',plek:'CocoCay, Bahama’s',titel:'Perfect Day CocoCay.',foto:'cococay',alt:'Tropisch eiland met turquoise water en een lange steiger',
 tekst:'Een tropisch privé-eiland. Wit zand, palmbomen, zwembaden en helderblauw water. Voeten in het zand en verder hoeft er niets.',weetje:'Aan wal van 07.00 tot 17.00 uur',weer:['cococay',28,'Zo warm dat niets doen een prima plan is.']},
{dag:'Dinsdag 27 april',k:'27',m:'apr',plek:'Op zee',titel:'Een dag op zee.',foto:'deck',alt:'Het Solarium op de Allure of the Seas, met zwembad en palmbomen',
 tekst:'Alle tijd om ons schip te ontdekken. Zwemmen, lekker eten en een show in de avond. In het Solarium is het rustig, daar mogen alleen volwassenen komen.',weetje:'Een hele dag aan boord',weer:[null,'27 tot 29','Zon op het dek en een windje door de haren.']},
{dag:'Woensdag 28 april',k:'28',m:'apr',plek:'Samaná, Dominicaanse Republiek',titel:'Samaná.',foto:'samana',alt:'Groene baai met palmen en een tropisch strand',
 tekst:'Welkom in de Dominicaanse Republiek! Een groene baai, bergen vol palmen en stille stranden. Wat we gaan doen, kiezen we samen.',weetje:'Aan wal van 08.00 tot 17.00 uur',weer:['samana',31,'Tropisch warm. Een buitje? Dan schuilen we met iets lekkers.']},
{dag:'Donderdag 29 april',k:'29',m:'apr',plek:'Puerto Plata, Dominicaanse Republiek',titel:'Puerto Plata.',foto:'puerto',alt:'Kleurrijke historische huizen met groene bergen erachter',
 tekst:'Een kleurrijke stad met oude straatjes en groene bergen erachter. Even rondkijken, en dan ergens lekker lunchen.',weetje:'Aan wal van 08.00 tot 17.00 uur',weer:['puerto',29,'Een goed excuus om nog iets kouds te bestellen.']},
{dag:'Vrijdag 30 april',k:'30',m:'apr',plek:'Op zee',titel:'Nog even genieten.',foto:'allurethree',alt:'De Allure of the Seas in de avondzon',
 tekst:'De tweede dag op zee. Uitslapen, onze favoriete plekjes nog eens bezoeken en met z’n allen dineren terwijl de zon ondergaat.',weetje:'Een rustige dag aan boord',weer:[null,'27 tot 29','Ligstoel uitkiezen en lekker blijven liggen.']},
{dag:'Zaterdag 1 mei',k:'1',m:'mei',plek:'Nassau, Bahama’s',titel:'Nassau.',foto:'nassau',alt:'Pastelkleurige huizen langs turquoise water',
 tekst:'Onze laatste eilanddag. Vrolijke huizen, gezellige winkeltjes en water in alle kleuren blauw.',weetje:'Aan wal van 07.30 tot 17.30 uur',weer:['nassau',29,'Slipperweer! De sokken blijven aan boord.']},
{dag:'Zondag 2 mei',k:'2',m:'mei',plek:'Miami naar Naples',titel:'De wilde kant van Florida.',foto:'suv',alt:'Een grote witte luxe SUV',
 tekst:'We halen onze grote luxe SUV op en rijden dwars door de moerassen naar Naples. Onderweg stappen we op een airboat, op zoek naar alligators!',weetje:'Aankomst schip 06.00 uur, eerste nacht in de villa',weer:['naples',30,'Buiten warm, in de auto heerlijk koel.']},
{dag:'Maandag 3 mei',k:'3',m:'mei',plek:'Naples',titel:'Ons eigen paradijs.',foto:'villa',alt:'Het zwembad en de jacuzzi van onze villa aan het water',
 tekst:'Wakker worden in onze eigen villa aan het water. Met een verwarmd zwembad, een jacuzzi en de zon op het terras.',weetje:'Niets moet vandaag',weer:['naples',30,'Zwembadweer! Pap, pas op voor het waterpistool.']},
{dag:'Dinsdag 4 mei',k:'4',m:'mei',plek:'Naples',titel:'Ontdek Naples.',foto:'naples',alt:'Winkels en terrassen aan het water in Naples',
 tekst:'Mam, dit wordt uw dag! Chique winkels, mooie terrassen en een lange lunch. En aan het eind van de middag kijken we hoe de zon in zee zakt.',weetje:'Winkelen aan Fifth Avenue South',weer:['naples',31,'Mam, in de winkels is het lekker koel.']},
{dag:'Woensdag 5 mei',k:'5',m:'mei',plek:'Naples',titel:'Hoera, Anton is jarig!',foto:'birthday',alt:'Een verjaardagstaart met ballonnen bij een tropisch zwembad',
 tekst:'Anton wordt zes, in Florida! Een hele dag feest bij de villa. Met taart, cadeautjes, zwemmen en een watergevecht met opa.',weetje:'Antons verjaardag',weer:['naples',31,'De taart moet snel op, anders smelt de slagroom.']},
{dag:'Donderdag 6 mei',k:'6',m:'mei',plek:'Naples naar Miami',titel:'Van Naples naar huis.',foto:'road',alt:'Een lange rechte weg door de groene wetlands',
 tekst:'Na het ontbijt rijden we rustig terug naar Miami. Auto inleveren, op tijd naar het vliegveld, en dan ’s nachts de oceaan over.',weetje:'Nachtvlucht naar Amsterdam',weer:['miamiair',30,'Nog één keer opladen in de zon.']},
{dag:'Vrijdag 7 mei',k:'7',m:'mei',plek:'Thuis',titel:'Weer thuis, vol verhalen.',foto:'homeflight',alt:'Vliegtuigvleugel boven de wolken bij zonsopkomst',
 tekst:'Terug op Schiphol. De koffers vol, het hoofd vol, en honderden foto’s om samen terug te kijken.',weetje:'Aankomst in Nederland',weer:['schiphol',17,'Brr! Gelukkig zijn we lekker bruin.']}
];
const BERICHTEN=[
{d:'2027-01-01',van:'Van ons allemaal',wie:'allen',t:'Gelukkig nieuwjaar, lieve pap en mam! Dit jaar gaan we samen op reis. Met z’n vijven, vijftien dagen lang. Elke vrijdag staat hier een nieuw berichtje voor u.'},
{d:'2027-01-08',van:'Van Anton',wie:'anton',t:'Opa, ik ga u helemaal nat spuiten! We doen een watergevecht in ons eigen zwembad. U mag ook een waterpistool.'},
{d:'2027-01-15',van:'Van Rogier',wie:'rogier',t:'Meneer en mevrouw de Vries, ik heb alles weer geregeld. U hoeft nergens aan te denken. Alleen aan uw zonnebril.'},
{d:'2027-01-22',van:'Wist u dat?',wie:'weetje',t:'Ons schip is ruim 360 meter lang. Dat is langer dan drie voetbalvelden achter elkaar! En overal is wel iets lekkers te vinden.'},
{d:'2027-01-29',van:'Van uw Prinsesje',wie:'ro',t:'Pap, op de eerste avond zitten wij samen op het dek. U een BaCo, ik een vers sapje met een parasolletje. Proost alvast!'},
{d:'2027-02-05',van:'Van Anton',wie:'anton',t:'Opa, als u een bananensplit neemt, neem ik een heel groot ijsje. Niet tegen oma zeggen!'},
{d:'2027-02-12',van:'Van Ro',wie:'ro',foto:'diner',alt:'Een verfijnd gerecht op een mooi bord',t:'Mam, neem iets moois mee. Op het schip gaan we een avond heel chic uit eten. U mag het deftigste gerecht kiezen.'},
{d:'2027-02-19',van:'Van Rogier',wie:'rogier',t:'Meneer en mevrouw de Vries, de auto is geregeld. Groot, luxe en met airco. Instappen en genieten. Groetjes van uw eerste en beste schoonzoon.'},
{d:'2027-02-26',van:'Van Anton',wie:'anton',t:'Oma, gaan wij samen winkelen? Dan zoek ik iets moois voor u uit. Iets met glitters.'},
{d:'2027-03-05',van:'Wist u dat?',wie:'weetje',t:'Zuid-Florida is de enige plek ter wereld waar alligators én krokodillen in het wild leven. Pap, u mag ze tellen!'},
{d:'2027-03-12',van:'Van Rogier',wie:'rogier',foto:'airboat',alt:'Een airboat vaart door het moeras van de Everglades',t:'Meneer de Vries, heeft u deze boot al gezien? Daarmee varen we dwars door het moeras, op zoek naar alligators. Armen binnenboord, alstublieft!'},
{d:'2027-03-19',van:'Wist u dat?',wie:'weetje',t:'Midden op ons schip ligt een echt park, met meer dan 10.000 planten. Een wandeling door het groen, midden op zee.'},
{d:'2027-03-26',van:'Van Ro',wie:'ro',foto:'fifth',alt:'Palmbomen en winkels aan Fifth Avenue South in Naples',t:'Mam, in Naples is een straat vol chique winkels en mooie terrassen. Eerst kijken, dan passen, dan samen lunchen. De mannen dragen de tassen.'},
{d:'2027-04-02',van:'Van Anton',wie:'anton',t:'Opa en oma, ik word zes in Florida! We eten taart bij het zwembad. En daarna gaan we zwemmen. En daarna nog meer taart.'},
{d:'2027-04-09',van:'Van uw Prinsesje',wie:'ro',t:'Pap, nog maar twee weken! Ik heb alvast een plan voor de toetjes. De ene dag een dame blanche, de andere dag een bananensplit. En dan weer opnieuw.'},
{d:'2027-04-16',van:'Van Anton',wie:'anton',t:'Nog één week! Mijn zwembroek zit al in de koffer. En mijn waterpistool ook. Niet tegen oma zeggen!'},
{d:'2027-04-23',van:'Van ons allemaal',wie:'allen',t:'Lieve pap en mam, vandaag gaan we! De koffers staan klaar en Rogier heeft alles drie keer gecontroleerd. Samen op avontuur!'}
];
const MAKERS=[
['De Allure in Nassau en Chill Island','Larry D. Moore','CC BY 4.0','by/4.0'],['Central Park en Royal Promenade','Rennett Stowe','CC BY 2.0','by/2.0'],
['Boardwalk en eetzaal','elisfkc','CC BY-SA 2.0','by-sa/2.0'],['Vuurtoren van Nassau','Kiran891','CC BY-SA 4.0','by-sa/4.0'],
['Ocean Drive bij avond en boot tussen de waterlelies','chensiyuan','CC BY-SA 4.0','by-sa/4.0'],
['Cayo Levantado','Jorge Brazil','CC BY 2.0','by/2.0'],
['Blauwe reiger','Judy Gallagher','CC BY 2.0','by/2.0'],['Airboat bij de steiger','Cacophony','CC BY 2.5','by/2.5'],
['Koffers','Erwan Hesry','CC0','../publicdomain/zero/1.0'],['Española Way','Dough4872','CC BY-SA 4.0','by-sa/4.0'],['Naples bij avond','Charles Patrick Ewing','CC BY 2.0','by/2.0'],
['Fifth Avenue South','Franz Stellbrink','CC BY 3.0','by/3.0'],['Coquilles','Ralph Daily','CC BY 2.0','by/2.0']];

/* ---------- datum en aftelklok, altijd Nederlandse tijd ---------- */
const VERTREK=Date.parse('2027-04-23T00:00:00+02:00'),THUIS=Date.parse('2027-05-08T00:00:00+02:00'),BEGIN=Date.parse('2026-12-29T00:00:00+01:00');
const proef=(location.hash.match(/^#test-(\d{4}-\d\d-\d\d)$/)||[])[1];
const verschil=proef?Date.parse(proef+'T10:00:00+0'+(proef>='2027-03-28'?2:1)+':00')-Date.now():0;
const nu=()=>Date.now()+verschil;
const nlDatum=(t=nu())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).format(t);
const datumVan=i=>new Date(Date.UTC(2027,3,22+i)).toISOString().slice(0,10);
function klok(){
 const n=nu(),r=Math.max(0,Math.floor((VERTREK-n)/1000)),fase=n<VERTREK?'wachten':n<THUIS?'reis':'thuis';
 return {fase,d:Math.floor(r/86400),u:Math.floor(r%86400/3600),m:Math.floor(r%3600/60),s:r%60,
  deel:Math.max(0,Math.min(1,(n-BEGIN)/(VERTREK-BEGIN))),
  dag:fase==='reis'?Math.max(1,Math.min(15,Math.round((Date.parse(nlDatum())-Date.parse('2027-04-22'))/864e5))):-1};
}
const twee=n=>String(n).padStart(2,'0');
const nogTekst=k=>k.fase==='wachten'?(k.d===0?'Nog '+k.u+(k.u===1?' uur':' uur'):'Nog '+k.d+(k.d===1?' dag':' dagen')):k.fase==='reis'?'Dag '+k.dag+' van 15':'Wat een reis!';

/* ---------- weer ---------- */
const PLEK={miami:['Miami Beach',25.79,-80.13],cococay:['CocoCay',25.82,-77.94],samana:['Samaná',19.21,-69.34],puerto:['Puerto Plata',19.79,-70.69],nassau:['Nassau',25.08,-77.34],naples:['Naples',26.14,-81.80],miamiair:['Miami',25.79,-80.32],schiphol:['Schiphol',52.31,4.76]};
const live={},opgehaald={};
function weerSoort(c){if(c===0)return['zon','Zonnig'];if(c<=2)return['half','Zon en wolken'];if(c===3)return['wolk','Bewolkt'];if(c===45||c===48)return['wolk','Mist'];if(c<=67)return['bui','Regen mogelijk'];if(c<=77)return['wolk','Sneeuw'];if(c<=82)return['bui','Regenbuien'];if(c<=86)return['wolk','Sneeuwbuien'];return['bui','Onweersbuien mogelijk']}
function weerVan(i){
 const [p,max,zin]=DAGEN[i].weer,l=live[i];
 if(l){const s=weerSoort(l.code);return{soort:s[0],graden:Math.round(l.max)+'°',plek:PLEK[p][0],zin:s[1]+', minimaal '+Math.round(l.min)+'°'+(Number.isFinite(l.regen)?'. '+Math.round(l.regen)+'% kans op regen':'')+'.',bron:'Weersverwachting van Open-Meteo',echt:true}}
 return{soort:p==='schiphol'?'half':'zon',graden:max+'°',plek:p?PLEK[p][0]:'Op zee',zin,echt:false};
}
const weerkaart=i=>{const w=weerVan(i);return `<div class="weer${DAGEN[i].weer[0]==='schiphol'?' koel':''}">${weerIcoon(w.soort)}<div><b>${w.echt||!DAGEN[i].weer[0]?'':'Zo’n '}${w.graden}</b><p>${w.zin}</p>${w.bron?`<small>${w.bron}</small>`:''}</div></div>`};
async function haalWeer(i,klaar){
 const p=DAGEN[i].weer[0];if(!p)return;
 const ver=(Date.parse(datumVan(i))-Date.parse(nlDatum()))/864e5;if(ver<0||ver>15)return;
 opgehaald[p]??=(async()=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const[,lat,lon]=PLEK[p];
  const r=await fetch('https://api.open-meteo.com/v1/forecast?'+new URLSearchParams({latitude:lat,longitude:lon,daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',timezone:'auto',forecast_days:'16'}),{signal:c.signal});
  return r.ok?(await r.json()).daily:null}catch{return null}finally{clearTimeout(t)}})();
 const d=await opgehaald[p];if(!d||!Array.isArray(d.time))return;
 DAGEN.forEach((x,j)=>{if(x.weer[0]!==p)return;const k=d.time.indexOf(datumVan(j));if(k<0)return;
  const max=d.temperature_2m_max?.[k],min=d.temperature_2m_min?.[k],code=d.weather_code?.[k];
  if([max,min,code].every(Number.isFinite))live[j]={max,min,code,regen:d.precipitation_probability_max?.[k]}});
 klaar();
}
const ZON='<circle cx="24" cy="24" r="9.5" fill="#f2a63b"/><g stroke="#f2a63b" stroke-width="3.4" stroke-linecap="round"><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2"/></g>';
const WOLK='<path d="M15 38a8 8 0 0 1-.6-16A11 11 0 0 1 35.6 20.2 9 9 0 0 1 35 38z" fill="#8fb4c0"/>';
const weerIcoon=s=>'<svg viewBox="0 0 48 48" aria-hidden="true">'+(s==='zon'?ZON:s==='half'?'<g transform="translate(-6 -7) scale(.86)">'+ZON+'</g><g transform="translate(6 6) scale(.86)">'+WOLK+'</g>':s==='wolk'?WOLK:'<g transform="translate(0 -6)">'+WOLK+'</g><path d="M17 37l-2 6M25 37l-2 6M33 37l-2 6" stroke="#2f86a6" stroke-width="3" stroke-linecap="round"/>')+'</svg>';

/* ---------- alligatorteller ---------- */
let gators=0;try{gators=Math.max(0,parseInt(localStorage.getItem('florida-2027-gators'))||0)}catch{}
function zetGators(n){gators=n;try{localStorage.setItem('florida-2027-gators',n)}catch{}document.querySelectorAll('[data-gators]').forEach(e=>e.textContent=n+(n===1?' alligator':' alligators')+' gespot')}

/* ---------- foto's: los bestand of ingebakken ---------- */
const foto=n=>(window.FOTOS&&FOTOS[n])||'foto/'+n+'.webp';
const el=q=>document.querySelector(q);

/* ---------- kaart ---------- */
function kaart(){const k=KAART,p=k.P,naam=(q,t,dx,dy,a)=>`<g class="stip" transform="translate(${p[q]})"><circle r="17" class="ring"/><circle r="8.5"/><text x="${dx}" y="${dy}" text-anchor="${a}">${t}</text></g>`;
 return `<svg viewBox="10 70 970 610" role="img" aria-label="Kaart van onze reis: Miami, CocoCay, Samaná, Puerto Plata, Nassau, terug naar Miami en dan naar Naples"><path d="${k.rest}" class="land ver"/><path d="${k.us}${k.bs}${k.dr}" class="land"/><path d="${k.zee}" class="spoor"/><path d="${k.weg}" class="spoor weg"/><path id="zeeroute" d="${k.zee}" class="route" pathLength="1" stroke-dashoffset="1"/><path d="${k.weg}" class="route weg" pathLength="1" stroke-dashoffset="1"/>
 ${naam('naples','Naples',-30,-24,'middle')}${naam('miami','Miami',-20,46,'middle')}${naam('cococay','CocoCay',24,-14,'start')}${naam('nassau','Nassau',8,50,'middle')}${naam('puerto','Puerto Plata',-26,-14,'end')}${naam('samana','Samaná',2,58,'middle')}
 <g class="bootje" transform="translate(${p.miami})"><path d="M-24-3h48l-7 13h-34zM-15-12h27v8h-27zM-8-19h14v6h-14z"/></g></svg>`}

/* de boot vertrekt altijd in Miami, zodra de kaart in beeld komt, en trekt de rode lijn achter zich aan */
let vaart=0;
const vaarStop=()=>{cancelAnimationFrame(vaart);vaart=0};
function vaar(){vaarStop();const zee=el('#zeeroute'),weg=el('.route.weg'),boot=el('.bootje'),L=zee.getTotalLength();let t0=null;
 const zet=(a,b)=>{const p=zee.getPointAtLength(L*a),q=zee.getPointAtLength(Math.min(L,L*a+2));zee.setAttribute('stroke-dashoffset',1-a);weg.setAttribute('stroke-dashoffset',1-b);boot.setAttribute('transform',`translate(${p.x} ${p.y}) scale(${a<1&&q.x<p.x?-1:1} 1)`)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){zet(0,0);zee.setAttribute('stroke-dashoffset',0);weg.setAttribute('stroke-dashoffset',0);return}
 const stap=t=>{t0??=t;let s=(t-t0)/1000;if(s>22){t0=t;s=0}zet(Math.max(0,Math.min(1,(s-1.2)/14)),Math.max(0,Math.min(1,(s-15.8)/2)));vaart=requestAnimationFrame(stap)};
 zet(0,0);vaart=requestAnimationFrame(stap)}

/* ons huis: aankomen bij zonsondergang, lichten aan, zwembad, vanaf het water, en dan alle vier samen */
const HUIS=[['voor1','Dit is ons huis!','De voorkant van onze villa bij zonsondergang'],['voor2','’s Avonds gaan alle lichten aan.','De verlichte villa in de avond'],['zwembad','Zo loopt u naar het zwembad.','De open woonkamer aan het verlichte zwembad'],['achter','En zo ziet u het vanaf het water.','De achterkant van de villa met zwembad en steiger']];
const huisHtml=()=>`<div class="huis">${HUIS.map(([f,,a])=>`<img data-f="${f}" alt="${a}">`).join('')}<p></p></div>`;
let huisKlok=0;const huisStop=()=>clearTimeout(huisKlok);
function huisFilm(d){huisStop();const im=[...d.querySelectorAll('img')],p=d.querySelector('p');let k=0;
 const zeg=t=>{p.className='';p.textContent=t;void p.offsetWidth;p.className='in'};
 im.forEach(m=>{if(!m.src)m.src=foto(m.dataset.f);m.classList.remove('op')});d.className='huis begin';void d.offsetWidth;
 const stap=()=>{d.classList.remove('begin');if(k<4){im[k].classList.add('op');zeg(HUIS[k][1]);k++;huisKlok=setTimeout(stap,4600)}else{d.classList.add('samen');zeg('Vier nachten lang van ons.')}};
 d.onclick=()=>huisFilm(d);stap()}
