'use strict';
/* ========= EDITE SÓ ESTA PARTE ========= */
const habilidades = ['Criação de conteúdo digital','Design gráfico','Edição de imagens','Identidade visual','Social Media','Illustrator','Photoshop','Figma','Fotografia','Ilustração'];

/* pasta = pasta dentro de assets/projetos | n = nº de páginas (p01.webp, p02.webp...)
   tipo:'site' abre o site dentro de uma moldura | s = largura do cartão (1 a 12) | r = inclinação */
const projetos = [
  {t:'Fotolivro: Iemanjá', cat:'Fotografia', ano:'2026', pasta:'fotolivro', n:12, s:4, r:-1.5, ratio:'4/5',
   d:'Projeto de fotolivro inspirado em Iemanjá, com o objetivo de representar visualmente sua simbologia por meio da fotografia. A proposta explorou a composição das imagens, cores, elementos e cenários para transmitir a essência da temática e construir uma narrativa visual.',
   ferr:'Câmera T2I, Dedolight, gelatina azul, Photoshop e Lightroom'},
  {t:'CREW011: Apresentação', cat:'Social', ano:'2026', pasta:'post-apresentacao', n:4, s:4, r:2, ratio:'4/5',
   d:'Projeto de criação de posts para apresentar ao público a proposta de um site.', ferr:'Illustrator'},
  {t:'CREW011: Post informativo', cat:'Social', ano:'2026', pasta:'post-informativo', n:6, s:4, r:-2, ratio:'4/5',
   d:'Projeto de criação de post informativo com o objetivo de apresentar ao público um pouco do tema abordado no site.', ferr:'Illustrator'},
  {t:'Site CREW011', cat:'Web', ano:'2026', pasta:'site', tipo:'site', capa:'capa.webp', s:4, r:1.5, ratio:'4/5',
   d:'Projeto acadêmico de desenvolvimento de um site sobre o movimento Hip Hop, apresentando sua história, evolução e principais elementos. A identidade visual foi inspirada na cultura urbana, utilizando grafites, cores e elementos gráficos relacionados ao movimento para criar uma experiência visual interativa e temática.',
   ferr:'Figma e HTML', url:'https://crew-011.pagina-oficial.com/'},
  {t:'Zine: FOMO', cat:'Editorial', ano:'2026', pasta:'zine', n:2, s:4, r:-2, ratio:'3/4',
   d:'Projeto acadêmico de criação de um zine impresso sobre o tema FOMO (Fear of Missing Out), abordando a sensação de estar perdendo experiências e acontecimentos. O projeto explorou elementos gráficos, tipografia e composição visual para transmitir o tema de forma criativa e expressiva.',
   ferr:'Illustrator e Photoshop'},
  {t:'Cartaz de divulgação', cat:'Impresso', ano:'2026', pasta:'cartaz', n:1, s:4, r:2, ratio:'3/4',
   d:'Projeto acadêmico de criação de cartaz para divulgação de um evento, utilizando técnicas manuais de composição. O plano de fundo foi desenvolvido com recortes de revistas, enquanto a tipografia foi criada fisicamente durante uma oficina tipográfica. A proposta explorou a criatividade, a experimentação e a combinação de diferentes elementos visuais.',
   ferr:'Illustrator e prensa tipográfica'},
  {t:'Artbook: Civilização Ficcional (Nyxal)', cat:'Editorial', ano:'2026', pasta:'artbook', n:18, s:6, r:1, ratio:'3/2',
   d:'Projeto acadêmico de criação de uma civilização fictícia, explorando a criatividade e a construção de um universo próprio. O trabalho envolveu o desenvolvimento de conceitos, características culturais e elementos visuais para dar identidade e personalidade à civilização.',
   ferr:'Illustrator, Photoshop e Canva'},
  {t:'Cartões postais: Invicible', cat:'Impresso', ano:'2026', pasta:'postais', n:10, s:6, r:-1, ratio:'3/2',
   d:'Projeto acadêmico de criação de cartões-postais com artes abstratas inspiradas em músicas. O objetivo foi traduzir sensações, ritmos e emoções em composições visuais, explorando formas, cores e elementos gráficos para representar visualmente cada música.',
   ferr:'Illustrator'}
];
/* ======================================== */

const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const cores=['#F4A3C8','#D8F24A','#CFEBCB','#F1ECE2'];
const pg=(p,i)=>`assets/projetos/${p.pasta}/p${String(i).padStart(2,'0')}.webp`;
const capaDe=p=>p.capa?`assets/projetos/${p.pasta}/${p.capa}`:pg(p,1);

$('#adesivos').innerHTML = habilidades.map((h,i)=>
  `<span class="adesivo" style="--c:${cores[i%4]};--r:${[-3,2,-1,3,-2,1][i%6]}deg">${h}</span>`).join('');

// Abas
const cats=['Todos',...new Set(projetos.map(p=>p.cat))];
$('#abas').innerHTML = cats.map((c,i)=>`<button class="${i?'':'on'}" data-f="${c}">( ${c} )</button>`).join('');
$('#grade').innerHTML = projetos.map((p,i)=>
  `<button class="card${p.s<4?' peq':''}" data-i="${i}" data-cat="${p.cat}" style="--s:${p.s};--r:${p.r}deg;--ratio:${p.ratio}">
    <img src="${capaDe(p)}" alt="Capa do projeto ${p.t}" loading="lazy"><h3>${p.t}</h3><p>( ${p.cat} ) ${p.ano}</p></button>`).join('');
$('#abas').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  $$('#abas button').forEach(x=>x.classList.toggle('on',x===b));
  $$('.card').forEach(c=>c.hidden = b.dataset.f!=='Todos' && c.dataset.cat!==b.dataset.f);
});

/* ===== VISOR: mostra o projeto completo dentro da página ===== */
const modal=$('#modal'), tela=$('#tela'), ctrl=$('#ctrl'), ant=$('#ant'), prox=$('#prox');
let atual=null, pagina=1;

function mostra(){
  const p=atual;
  tela.innerHTML=`<img src="${pg(p,pagina)}" alt="${p.t}, página ${pagina} de ${p.n}">`;
  $('#cont').textContent=`${pagina} / ${p.n}`;
  ant.disabled=pagina===1; prox.disabled=pagina===p.n;
  tela.scrollTo(0,0);
  if(pagina<p.n){ new Image().src=pg(p,pagina+1); }   // já carrega a próxima
}
function abre(i){
  atual=projetos[i]; pagina=1;
  $('#m-cat').textContent=`( ${atual.cat} ) ${atual.ano}`;
  $('#m-tit').textContent=atual.t; $('#m-desc').textContent=atual.d;
  $('#m-ferr').textContent='Ferramentas: '+atual.ferr;
  const lk=$('#m-link'); lk.hidden=!atual.url; if(atual.url) lk.href=atual.url;
  if(atual.tipo==='site'){
    tela.innerHTML=`<iframe src="assets/projetos/${atual.pasta}/crew011.html" title="${atual.t}" loading="lazy"></iframe>`;
    ctrl.hidden=true; $('#m-dica').textContent='Navegue pelo site aqui mesmo, como se estivesse nele.';
  } else {
    ctrl.hidden=atual.n===1;
    $('#m-dica').textContent=atual.n>1?'Use as setas ← → ou deslize. Clique na imagem para ampliar.':'Clique na imagem para ampliar.';
    mostra();
  }
  modal.showModal();
}
function vai(d){ if(!atual||atual.tipo==='site') return; const n=pagina+d; if(n<1||n>atual.n) return; pagina=n; mostra(); }
$('#grade').addEventListener('click',e=>{ const c=e.target.closest('.card'); if(c) abre(c.dataset.i); });
ant.addEventListener('click',()=>vai(-1)); prox.addEventListener('click',()=>vai(1));
tela.addEventListener('click',e=>{ if(e.target.tagName==='IMG') e.target.classList.toggle('zoom'); });
modal.addEventListener('keydown',e=>{ if(e.key==='ArrowRight') vai(1); if(e.key==='ArrowLeft') vai(-1); });
let x0=null;
tela.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});
tela.addEventListener('touchend',e=>{ if(x0===null) return; const dx=e.changedTouches[0].clientX-x0; x0=null;
  if(Math.abs(dx)>60 && !tela.querySelector('img.zoom')) vai(dx<0?1:-1); });
function fecha(){ modal.close(); }
modal.addEventListener('close',()=>{ tela.innerHTML=''; atual=null; });   // para o site ao fechar
$('.fechar').addEventListener('click',fecha);
modal.addEventListener('click',e=>{ if(e.target===modal) fecha(); });

/* ===== PLAYER / PLAYHEAD ===== */
const secoes=$$('main section'), prog=$('#prog'), cab=$('#cabeca'), trilho=$('#trilho'), btn=$('#play');
const pad=n=>String(n).padStart(2,'0');
const maxScroll=()=>document.documentElement.scrollHeight-innerHeight;
const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;

function atualiza(){
  const p=maxScroll()>0?scrollY/maxScroll():0;
  prog.style.width=cab.style.left=(p*100)+'%';
  trilho.setAttribute('aria-valuenow',Math.round(p*100));
  const s=Math.round(p*180);
  $('#tempo').textContent=`${Math.floor(s/60)}:${pad(s%60)}`;
}
// marcas no trilho: onde começa cada seção
function marcas(){
  $$('.marco').forEach(m=>m.remove());
  secoes.forEach(s=>{
    const m=document.createElement('i'); m.className='marco';
    m.style.left=Math.min(100,s.offsetTop/maxScroll()*100)+'%'; trilho.appendChild(m);
  });
}
addEventListener('scroll',atualiza,{passive:true});
addEventListener('resize',()=>{marcas();atualiza();});
addEventListener('load',()=>{marcas();atualiza();});
atualiza();

// Nome da faixa conforme a seção
const observador=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  $('#num').textContent=pad(secoes.indexOf(e.target)+1); $('#nome').textContent=e.target.dataset.faixa;
  $$('nav a').forEach(a=>a.classList.toggle('ativo',a.getAttribute('href')==='#'+e.target.id));
}),{rootMargin:'-40% 0px -55% 0px'});
secoes.forEach(s=>observador.observe(s));

// Clicar ou usar as setas no trilho
const ir=p=>scrollTo({top:p*maxScroll(),behavior:reduz?'auto':'smooth'});
trilho.addEventListener('click',e=>{const r=trilho.getBoundingClientRect(); ir((e.clientX-r.left)/r.width);});
trilho.addEventListener('keydown',e=>{
  const p=scrollY/maxScroll();
  if(e.key==='ArrowRight'){e.preventDefault();ir(Math.min(1,p+.05));}
  if(e.key==='ArrowLeft'){e.preventDefault();ir(Math.max(0,p-.05));}
});

// Play: passeio automático
let tocando=false, raf;
function passo(){ if(!tocando) return; if(scrollY>=maxScroll()-1){parar();return;} scrollBy(0,1.3); raf=requestAnimationFrame(passo); }
function tocar(){tocando=true;btn.setAttribute('aria-pressed',true);btn.setAttribute('aria-label','Pausar passeio');raf=requestAnimationFrame(passo);}
function parar(){tocando=false;cancelAnimationFrame(raf);btn.setAttribute('aria-pressed',false);btn.setAttribute('aria-label','Tocar passeio automático');}
btn.addEventListener('click',()=>tocando?parar():tocar());
['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,e=>{ if(tocando && e.target!==btn) parar(); },{passive:true}));
if(reduz) btn.hidden=true;

// Formulário: abre o e-mail do visitante
$('#form').addEventListener('submit',e=>{
  e.preventDefault(); const em=$('#em'), st=$('.status');
  if(!em.checkValidity()){ st.textContent='Digite um e-mail válido.'; return; }
  location.href=`mailto:mariarebecalandim@gmail.com?subject=Contato pelo portfólio&body=Meu e-mail: ${encodeURIComponent(em.value)}`;
  st.textContent='Abrindo seu aplicativo de e-mail…';
});
$('#ano').textContent=new Date().getFullYear();
