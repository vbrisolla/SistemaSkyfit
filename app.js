const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').trim();
const G=['Todos',...new Set(M.map(a=>a.g))];
let g='Todos',y=0,q='';try{q=sessionStorage.getItem('busca')||''}catch{}

function find(t){ // número digitado: o exato vem primeiro; depois os que começam igual
  const s=norm(t).replace(/^(aparelho|maquina|numero|n) *(?=\d)/,''),pool=M.filter(a=>g==='Todos'||a.g===g);
  if(!s)return{r:pool};
  if(/^\d+$/.test(s)){const k=String(+s),hit=M.find(a=>a.n===+s),r=M.filter(a=>a!==hit&&(String(a.n).startsWith(k)||(k.length>1&&norm(a.nome).includes(k))));return{hit,r:hit?[hit,...r]:r,num:1}}
  const w=s.split(/ +/),sc=a=>{const n=norm(a.nome),all=n+' '+norm(a.al+' '+a.g+' '+a.m.map(x=>NM[x]).join(' '));return w.every(x=>all.includes(x))?(n.startsWith(s)?0:n.includes(s)?1:2):9};
  return{r:pool.map(a=>[sc(a),a]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1].n-b[1].n).map(x=>x[1])}
}
function list(){
  const t=$('q').value,{hit,r,num}=find(t);try{sessionStorage.setItem('busca',t)}catch{}
  $('clr').hidden=!t;$('chips').hidden=!!num;
  $('list').innerHTML=r.map(a=>`<li${a===hit?' class="hit"':''}><a href="#a${a.n}"><span class="n">${a.n}</span><span><b>${esc(a.nome)}</b><small>${a===hit?'Toque para ver como usar':esc(a.g)}</small></span>${MINI(a.n)}</a></li>`).join('');
  $('none').hidden=r.length>0;$('nmsg').textContent=num?`Não achamos o aparelho ${t.trim()}. Confira o número na máquina ou tente pelo nome.`:`Nada encontrado para “${t.trim()}”${g==='Todos'?'':' em '+g}. Tente o número que está na máquina.`;
  $('count').textContent=!r.length?'':num&&!hit?`Nenhum aparelho com o número ${t.trim()}. Parecidos:`:r.length+(r.length===1?' aparelho':' aparelhos');
}
function chips(){$('chips').innerHTML=G.map(x=>`<button type="button" aria-pressed="${x===g}">${x}</button>`).join('')}

// Corpo de frente e de costas; cada músculo é pintado quando o aparelho o usa
function body(on){
  const c=k=>on.includes(k)?'#ff4d74':'#3a5a96',mir=s=>s+`<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
  const p=(k,d)=>`<path d="${d}" fill="${c(k)}"/>`;
  const base='<circle cx="100" cy="24" r="16" fill="#5474b0"/><path d="M92 38h16v14H92z" fill="#5474b0"/>'+mir('<path d="M100 50C84 52 66 54 60 66C52 84 48 112 40 142L36 166L46 168C54 146 62 124 68 104C72 126 70 146 66 166C64 204 72 230 74 250C72 280 78 304 80 326L74 336H92C94 300 98 240 100 184Z" fill="#24427c"/>');
  const f=base+mir(p('peito','M98 62C84 60 74 64 72 72C72 88 86 94 98 90Z')+p('ombro','M72 58C60 60 56 70 57 82C64 82 69 76 72 66Z')+p('biceps','M57 86C52 96 50 106 50 116C58 116 64 104 67 86Z')+p('antebraco','M48 121C42 134 40 148 39 160L46 161C53 148 58 134 59 122Z')+p('abdomen','M98 95L84 97C82 118 82 140 88 158L98 164Z')+p('quadriceps','M71 170C68 200 74 224 78 242C88 240 91 214 90 180Z')+p('adutor','M92 180L98 186C98 204 96 218 93 226C91 212 92 196 92 180Z'));
  const b=base+mir(p('trapezio','M98 46L82 56L90 84L98 96Z')+p('posterior-ombro','M74 57C60 60 56 70 57 82C66 80 74 72 78 62Z')+p('triceps','M57 86C52 96 50 108 50 118C58 116 64 104 67 86Z')+p('antebraco','M48 123C42 134 40 148 39 160L46 161C53 148 58 134 59 124Z')+p('dorsal','M80 72C72 78 71 92 74 108C80 122 88 130 97 134L98 102L88 88Z')+p('lombar','M97 138L84 130C82 138 81 144 80 150L98 156Z')+p('gluteo','M98 160L78 154C66 164 68 184 78 190C88 192 96 186 98 180Z')+p('posterior','M71 194C70 212 74 230 77 242C88 240 92 216 94 194C86 198 78 198 71 194Z')+p('panturrilha','M76 252C74 270 77 286 82 296C90 284 92 268 91 252Z'));
  return `<svg viewBox="20 0 380 345" role="img" aria-label="Corpo de frente e de costas com os músculos usados em destaque: ${on.map(k=>NM[k]).join(', ')}"><g>${f}</g><g transform="translate(200)">${b}</g></svg>`;
}
function show(a){
  $('page').innerHTML=`<div class="head"><span class="n">${a.n}</span><div><h1>${esc(a.nome)}</h1><p>${a.g}</p></div></div>
<div class="cols"><div class="med">${a.v?`<figure class="vid"><video src="videos/${a.v}.mp4" poster="videos/${a.v}.jpg" controls muted loop playsinline preload="metadata" aria-label="Vídeo: ${esc(a.nome)}"></video><figcaption>Movimento completo<span>Animação de teste. O vídeo gravado na academia entra aqui.</span></figcaption></figure>`:''}<figure class="vid${a.v?' min':''}">${body(a.m)}<figcaption>${a.m.map(k=>NM[k]).join(', ')}<span>${a.v?'Músculos mais usados.':'O vídeo do exercício entra neste espaço.'}</span></figcaption></figure></div>
<div><section class="adj"><h2>Antes, ajuste a máquina</h2><p>${esc(a.adj)}</p></section><h2>Como fazer</h2><ol>${a.st.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h2>Evite</h2><ul>${a.er.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
<p class="stop">Sentiu dor? Pare e chame um professor.</p></div></div>`;
  const v=$('page').querySelector('video');if(v&&!matchMedia('(prefers-reduced-motion:reduce)').matches){v.muted=true;v.play().catch(()=>addEventListener('touchend',()=>v.isConnected&&v.play().catch(()=>{}),{once:true}))}
}
function route(){
  const m=/^#a0*(\d+)$/.exec(location.hash)||(!location.hash&&/^\/a0*(\d+)\/?$/.exec(location.pathname)),a=m&&M.find(x=>x.n===+m[1]),was=$('ap').hidden;
  if(m&&!a){$('q').value=m[1];list()}
  if(a){if(was)y=$('tela').scrollTop;show(a)}else $('page').textContent=''; // para o vídeo ao sair
  $('ap').hidden=!a;$('busca').hidden=!!a;$('tela').scrollTop=a?0:y;
}
$('q').value=q;chips();list();route();
$('q').addEventListener('input',()=>{list();const t=$('tela'),h=document.querySelector('.top').offsetHeight;if(t.scrollTop>h)t.scrollTop=h});
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){const l=$('list').querySelector('a');if(l&&$('q').value.trim()&&(find($('q').value).hit||$('list').children.length===1)){e.preventDefault();location.hash=l.getAttribute('href')}else $('q').blur()}});
const clear=f=>{$('q').value='';if(f)g='Todos';chips();list()};
$('clr').addEventListener('click',()=>{clear();$('q').focus()});$('all').addEventListener('click',()=>clear(1));
$('home').addEventListener('click',()=>{clear(1);y=0}); // logo: tela inicial, com a busca limpa
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g=b.textContent;const x=$('chips').scrollLeft;chips();$('chips').scrollLeft=x;list()});
addEventListener('hashchange',route);
