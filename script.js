{
const PARA  = "mi princesa";        // cómo le dices
const FIRMA = "— con amor, fer";   // cómo firmas
const RAZONES = [
  "Porque tu risa me arregla el día, aunque haya sido el peor.",
  "Por cómo me miras cuando crees que no me doy cuenta.",
  "por la manera en que me besas",
  "Por tus abrazos, que son mi lugar favorito del mundo.",
  "Porque me escuchas de verdad, incluso cuando hablo de código.",
  "Porque me haces sentir en casa.",
  "Por lo bonita que te ves recién despertada.",
  "Porque siempre crees en mí, incluso cuando yo no.",
  "Por todas nuestras bromas que nadie más entiende.",
  "Porque eres la primera persona a la que quiero contarle todo.",
  "Por lo valiente que eres, aunque no lo veas.",
  "Porque me cuidas en los detalles pequeños.",
  "Por la forma en que dices mi nombre.",
  "Porque contigo puedo ser yo, sin filtros.",
  "Por las veces que me hiciste reír cuando quería llorar.",
  "Porque eres mi mejor amiga además de mi pareja.",
  "Por tu paciencia conmigo (que sé que a veces es mucha).",
  "Porque quiero vivir mil aventuras más a tu lado.",
  "Por tu corazón tan bueno con todo el mundo.",
  "Porque tus mensajes de buenos días me sacan una sonrisa.",
  "Por cómo me tomas de la mano sin decir nada.",
  "Porque me inspiras a ser mejor persona.",
  "Por tus hermosos ojitos",
  "Porque cuando estoy contigo el tiempo vuela.",
  "Por todo lo que hemos superado juntas.",
  "Porque haces que los días normales se sientan especiales.",
  "Por tu manera de ver el mundo.",
  "Porque eres hermosa por dentro y por fuera.",
  "Porque mi corazon solo late por ti y para ti.",
  "Porque sí. Porque eres tú. Y eso basta."
];
/* ============================== */

const $=id=>document.getElementById(id);
const jar=$('jar'),veil=$('veil');
const KEY='frasco-razones-v1';
const COLORS=['#ffd1dc','#ffe7a8','#c9ecd9','#cfe3ff','#ffd8b8','#f4c6f0'];
let order=[],pos=0;

$('sub').textContent='Toca el frasco y saca un papelito, '+PARA+' 💌';
$('firma').textContent=FIRMA;

function shuffle(n){const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function save(){try{localStorage.setItem(KEY,JSON.stringify({order,pos,n:RAZONES.length}))}catch(e){}}
function load(){
  try{const s=JSON.parse(localStorage.getItem(KEY));
    if(s&&s.n===RAZONES.length&&Array.isArray(s.order)){order=s.order;pos=s.pos;return}}catch(e){}
  order=shuffle(RAZONES.length);pos=0;
}

/* papelitos fijos dentro del frasco (posiciones pseudoaleatorias estables) */
const SLOTS=(()=>{const out=[];let seed=7;const r=()=>((seed=(seed*9301+49297)%233280)/233280);
  for(let i=0;i<RAZONES.length;i++){
    const row=Math.floor(i/6),col=i%6;
    out.push({x:58+col*31+r()*12,y:322-row*26-r()*10,rot:Math.round(r()*80-40),c:COLORS[i%COLORS.length]});
  }return out})();

function drawJar(){
  const left=RAZONES.length-pos;
  const papers=SLOTS.slice(0,left).map(p=>
    `<g transform="translate(${p.x} ${p.y}) rotate(${p.rot})">
       <rect x="-14" y="-8" width="28" height="16" rx="2" fill="${p.c}" stroke="rgba(74,20,36,.25)"/>
       <path d="M-14 0H14" stroke="rgba(74,20,36,.18)"/></g>`).join('');
  jar.innerHTML=`<svg viewBox="0 0 280 380" aria-hidden="true">
    <ellipse cx="140" cy="366" rx="110" ry="10" fill="rgba(74,20,36,.15)"/>
    <defs><clipPath id="inside"><path d="M62 92 Q40 110 40 150 V330 Q40 358 70 358 H210 Q240 358 240 330 V150 Q240 110 218 92Z"/></clipPath></defs>
    <path d="M62 92 Q40 110 40 150 V330 Q40 358 70 358 H210 Q240 358 240 330 V150 Q240 110 218 92Z" fill="var(--glass)"/>
    <g clip-path="url(#inside)">${papers}</g>
    <path d="M62 92 Q40 110 40 150 V330 Q40 358 70 358 H210 Q240 358 240 330 V150 Q240 110 218 92Z" fill="none" stroke="var(--edge)" stroke-width="3"/>
    <path d="M58 150 V320" stroke="rgba(255,255,255,.7)" stroke-width="7" stroke-linecap="round"/>
    <path d="M72 128 Q66 136 64 146" stroke="rgba(255,255,255,.7)" stroke-width="5" stroke-linecap="round" fill="none"/>
    <rect x="58" y="72" width="164" height="24" rx="6" fill="#e0445f"/>
    <rect x="66" y="54" width="148" height="24" rx="8" fill="#c23350"/>
    <path d="M66 66 H214" stroke="rgba(255,255,255,.3)" stroke-width="2"/>
    <g transform="translate(140 228)">
      <rect x="-54" y="-24" width="108" height="48" rx="6" fill="#fffaf3" stroke="rgba(74,20,36,.3)"/>
      <path d="M0 10 C-14 0 -18 -6 -18 -11 A8 8 0 0 1 0 -14 A8 8 0 0 1 18 -11 C18 -6 14 0 0 10Z" fill="#e0445f"/>
    </g>
  </svg>`;
  $('count').textContent=left===0
    ? 'Ya leíste las '+RAZONES.length+' razones ♥'
    : `Quedan ${left} de ${RAZONES.length} papelitos`;
  $('hint').textContent=left===0?'¡El frasco está vacío!':(pos===0?'Toca el frasco':'Toca para sacar otro');
  $('reset').style.visibility=pos>0?'visible':'hidden';
}

function hearts(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const r=jar.getBoundingClientRect();
  for(let i=0;i<6;i++){const h=document.createElement('span');h.className='heart';h.textContent='♥';
    h.style.left=(r.left+r.width*(.2+Math.random()*.6))+'px';h.style.top=(r.top+r.height*.2)+'px';
    h.style.animationDelay=(i*.08)+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),1700)}
}

function draw(){
  if(pos>=RAZONES.length){$('num').textContent='';$('txt').textContent='Ya no quedan papelitos… pero te sigo queriendo por mil razones más.';show();return}
  jar.classList.remove('shake');void jar.offsetWidth;jar.classList.add('shake');
  const i=order[pos++];save();
  setTimeout(()=>{
    $('num').textContent='Razón #'+(pos);
    $('txt').textContent=RAZONES[i];
    drawJar();hearts();show();
  },350);
}
function show(){veil.classList.remove('on');void veil.offsetWidth;veil.classList.add('on');$('otra').focus()}
function hide(){veil.classList.remove('on');jar.focus()}

jar.addEventListener('click',draw);
$('otra').addEventListener('click',()=>{hide();setTimeout(draw,150)});
$('cerrar').addEventListener('click',hide);
veil.addEventListener('click',e=>{if(e.target===veil)hide()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
$('reset').addEventListener('click',()=>{order=shuffle(RAZONES.length);pos=0;save();drawJar()});

load();drawJar();
}
